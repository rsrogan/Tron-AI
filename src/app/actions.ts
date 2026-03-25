'use server';

import prisma from '@/lib/prisma';

export async function getTasks() {
  const user = await prisma.user.upsert({
    where: { email: 'default@jarvisx.ai' },
    update: {},
    create: {
      email: 'default@jarvisx.ai',
      name: 'User',
    },
  });

  return prisma.task.findMany({
    where: { userId: user.id },
    orderBy: { dueDate: 'asc' },
  });
}

export async function getRecentConversations() {
  const user = await prisma.user.upsert({
    where: { email: 'default@jarvisx.ai' },
    update: {},
    create: {
      email: 'default@jarvisx.ai',
      name: 'User',
    },
  });

  return prisma.conversation.findMany({
    where: { userId: user.id },
    take: 20,
    orderBy: { updatedAt: 'desc' },
  });
}

export async function getConversation(id: string) {
  return prisma.conversation.findUnique({
    where: { id },
    include: {
      messages: {
        orderBy: { createdAt: 'asc' }
      }
    }
  });
}
