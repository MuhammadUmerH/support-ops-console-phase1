import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  await prisma.review.deleteMany();
  await prisma.escalation.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.order.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@test.com",
      password: "password",
      role: "ADMIN",
    },
  });

  const reviewer = await prisma.user.create({
    data: {
      name: "Reviewer",
      email: "reviewer@test.com",
      password: "password",
      role: "REVIEWER",
    },
  });

  const customer1 = await prisma.customer.create({
    data: {
      name: "Muhammad Umer",
      email: "umer@test.com",
      phone: "+92-300-1234567",
    },
  });

  const customer2 = await prisma.customer.create({
    data: {
      name: "John Smith",
      email: "john@test.com",
    },
  });

  const customer3 = await prisma.customer.create({
    data: {
      name: "Sarah Johnson",
      email: "sarah@test.com",
    },
  });

  const customer4 = await prisma.customer.create({
    data: {
      name: "Ali Khan",
      email: "ali@test.com",
    },
  });

  const customer5 = await prisma.customer.create({
    data: {
      name: "Emma Wilson",
      email: "emma@test.com",
    },
  });

  const order1 = await prisma.order.create({
    data: {
      orderNumber: "ORD-1001",
      total: 125,
      customerId: customer1.id,
      status: "DELIVERED",
    },
  });

  const order2 = await prisma.order.create({
    data: {
      orderNumber: "ORD-1002",
      total: 85,
      customerId: customer1.id,
      status: "SHIPPED",
    },
  });

  const order3 = await prisma.order.create({
    data: {
      orderNumber: "ORD-1003",
      total: 230,
      customerId: customer2.id,
      status: "PAID",
    },
  });

  const order4 = await prisma.order.create({
    data: {
      orderNumber: "ORD-1004",
      total: 199,
      customerId: customer3.id,
      status: "PAID",
    },
  });

  const order5 = await prisma.order.create({
    data: {
      orderNumber: "ORD-1005",
      total: 320,
      customerId: customer4.id,
      status: "PAID",
    },
  });

  const order6 = await prisma.order.create({
    data: {
      orderNumber: "ORD-1006",
      total: 89,
      customerId: customer5.id,
      status: "DELIVERED",
    },
  });

  const conversation1 = await prisma.conversation.create({
    data: {
      customerId: customer1.id,
      orderId: order1.id,
      status: "OPEN",
    },
  });

  const conversation2 = await prisma.conversation.create({
    data: {
      customerId: customer2.id,
      orderId: order3.id,
      status: "OPEN",
    },
  });

  const conversation3 = await prisma.conversation.create({
    data: {
      customerId: customer3.id,
      orderId: order4.id,
      status: "OPEN",
    },
  });

  const conversation4 = await prisma.conversation.create({
    data: {
      customerId: customer4.id,
      orderId: order5.id,
      status: "OPEN",
    },
  });

  const conversation5 = await prisma.conversation.create({
    data: {
      customerId: customer5.id,
      orderId: order6.id,
      status: "OPEN",
    },
  });

  await prisma.message.createMany({
    data: [
      {
        conversationId: conversation1.id,
        sender: "CUSTOMER",
        content: "Hi, I want a refund for my order.",
      },
      {
        conversationId: conversation1.id,
        sender: "AI",
        content: "I understand. I'll forward your refund request for review.",
      },
      {
        conversationId: conversation2.id,
        sender: "CUSTOMER",
        content: "Where is my package?",
      },
      {
        conversationId: conversation2.id,
        sender: "AI",
        content: "Your package has been shipped and is currently in transit.",
      },
    ],
  });

  await prisma.message.createMany({
    data: [
      {
        conversationId: conversation3.id,
        sender: "CUSTOMER",
        content: "My package arrived damaged.",
      },
      {
        conversationId: conversation3.id,
        sender: "AI",
        content: "Your request has been forwarded for review.",
      },
      {
        conversationId: conversation4.id,
        sender: "CUSTOMER",
        content: "Please cancel my order.",
      },
      {
        conversationId: conversation4.id,
        sender: "AI",
        content: "A reviewer will verify your request.",
      },
      {
        conversationId: conversation5.id,
        sender: "CUSTOMER",
        content: "I need a refund.",
      },
      {
        conversationId: conversation5.id,
        sender: "AI",
        content: "Your refund request has been escalated.",
      },
    ],
  });

  const escalation1 = await prisma.escalation.create({
    data: {
      conversationId: conversation1.id,
      reason: "Customer requested a refund.",
      status: "PENDING",
    },
  });

  const escalation2 = await prisma.escalation.create({
    data: {
      conversationId: conversation2.id,
      reason: "Delivery investigation required.",
      status: "APPROVED",
    },
  });

  const escalation3 = await prisma.escalation.create({
    data: {
      conversationId: conversation3.id,
      reason: "Damaged product investigation.",
      status: "PENDING",
    },
  });

  const escalation4 = await prisma.escalation.create({
    data: {
      conversationId: conversation4.id,
      reason: "Customer requested cancellation.",
      status: "PENDING",
    },
  });

  const escalation5 = await prisma.escalation.create({
    data: {
      conversationId: conversation5.id,
      reason: "Refund requested.",
      status: "PENDING",
    },
  });

  await prisma.review.create({
    data: {
      escalationId: escalation2.id,
      reviewerId: reviewer.id,
      decision: "APPROVED",
      comment: "Refund approved after verification.",
    },
  });

  await prisma.auditLog.createMany({
    data: [
      {
        action: "ESCALATION_CREATED",
        entity: "Escalation",
        entityId: escalation1.id,
        metadata: {
          reason: "Refund Request",
        },
      },
      {
        action: "ESCALATION_APPROVED",
        entity: "Escalation",
        entityId: escalation2.id,
        metadata: {
          reviewerId: reviewer.id,
        },
      },
      {
        action: "ESCALATION_CREATED",
        entity: "Escalation",
        entityId: escalation3.id,
        metadata: {
          reason: "Damaged product",
        },
      },
      {
        action: "ESCALATION_CREATED",
        entity: "Escalation",
        entityId: escalation4.id,
        metadata: {
          reason: "Cancellation",
        },
      },
      {
        action: "ESCALATION_CREATED",
        entity: "Escalation",
        entityId: escalation5.id,
        metadata: {
          reason: "Refund",
        },
      },
    ],
  });

  console.log("✅ Seed complete");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
