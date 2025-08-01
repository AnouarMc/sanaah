import Stripe from "stripe";
import { createOrder } from "@/db/order";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-30.basil",
});

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { message: "Missing signature" },
        { status: 400 }
      );
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      const { userId } = session.metadata || {};
      const { address, phone } = session.customer_details || {};
      const deliveryPrice = session.shipping_cost?.amount_total! / 100;
      const paymentIntent = session.payment_intent as string;
      const subtotal = session.amount_subtotal! / 100;
      const total = session.amount_total! / 100;

      const lineItems = await stripe.checkout.sessions.listLineItems(
        session.id,
        { expand: ["data.price.product"] }
      );

      const orderItems = lineItems.data.map((item) => {
        const price = item.amount_total / 100;
        const quantity = item.quantity!;
        const product = item.price?.product;
        let productMeta: Record<string, string> = {};
        let variantId = "";
        if (typeof product === "object" && product && !("deleted" in product)) {
          productMeta = product.metadata || {};
          variantId = productMeta.variantId || "";
        }

        return {
          variantId,
          name: item.description || "",
          imageUrl: productMeta.imageUrl || "",
          color: productMeta.color || "",
          size: productMeta.size || "",
          price,
          quantity,
          variant: { connect: { id: variantId } },
        };
      });

      await createOrder({
        user: { connect: { id: userId } },
        address: JSON.parse(JSON.stringify(address)),
        customerPhone: phone || "",
        paymentIntent,
        orderSubtotal: subtotal,
        deliveryPrice,
        total,
        orderItems,
      });
    }

    return NextResponse.json({}, { status: 200 });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
