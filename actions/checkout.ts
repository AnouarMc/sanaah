"use server";

import Stripe from "stripe";
import { auth } from "@/auth";
import { getDeliveryPrice } from "@/lib/utils";
import { getProductVariantsByIds } from "@/db/product";
import { DeliveryOption, UnknownError } from "@/types";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-30.basil",
});

interface CreateCheckoutProps {
  cart: { id: string; quantity: number }[];
  delivery: DeliveryOption;
}

export const createCheckoutSession = async ({
  cart,
  delivery,
}: CreateCheckoutProps) => {
  try {
    const user = (await auth())?.user;
    if (!user?.email || !user.id) {
      throw new Error(`Error creating checkout session not authorized`);
    }

    const ids = cart.map((item) => item.id);
    const variants = await getProductVariantsByIds(ids);
    const verifiedVariants = cart.map((cartItem) => {
      const variant = variants.find((p) => p.id === cartItem.id);
      if (!variant) {
        throw new Error(
          `Error creating checkout session product id ${cartItem.id} not found`
        );
      }

      if (cartItem.quantity < 0) {
        throw new Error(`Invalid quantity for product ${variant.product.name}`);
      }

      if (variant.stock < cartItem.quantity) {
        throw new Error(
          `Error creating checkout session quantity bigger than avaialble stock`
        );
      }

      return {
        id: variant.id,
        name: variant.product.name,
        imageUrl: variant.product.images[0],
        price: variant.discountPrice || variant.price,
        size: variant.size.name,
        color: variant.color.name,
        quantity: cartItem.quantity,
      };
    });

    const deliveryPrice = getDeliveryPrice(delivery);
    const session = await stripe.checkout.sessions.create({
      metadata: {
        userId: user.id,
        cart: JSON.stringify(verifiedVariants.map((item) => item.id)),
      },
      customer_email: user.email,
      mode: "payment",
      invoice_creation: { enabled: true },
      billing_address_collection: "required",
      phone_number_collection: { enabled: true },
      line_items: verifiedVariants.map(
        ({ name, color, size, imageUrl, quantity, price, id }) => ({
          price_data: {
            product_data: {
              name,
              images: [imageUrl],
              description: `${quantity} x ${name}; Color: ${color}, Size: ${size}`,
              metadata: {
                color,
                size,
                imageUrl,
                variantId: id,
              },
            },
            currency: "usd",
            unit_amount: price * 100,
          },
          quantity,
        })
      ),

      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: {
              amount: deliveryPrice * 100,
              currency: "usd",
            },
            display_name: delivery === "standard" ? "Standard" : "Express",
            delivery_estimate: {
              minimum: {
                unit: "business_day",
                value: delivery === "express" ? 1 : 5,
              },
              maximum: {
                unit: "business_day",
                value: delivery === "express" ? 5 : 14,
              },
            },
          },
        },
      ],

      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/customer/orders?postcheckout`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/cart`,
    });
    return {
      success: true,
      sessionId: session.id,
    } as const;
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: { message: new UnknownError().message },
    } as const;
  }
};
