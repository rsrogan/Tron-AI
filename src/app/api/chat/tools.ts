import { tool } from 'ai';
import { z } from 'zod';
import prisma from '@/lib/prisma';

// Helper to get or create a default user for local testing
async function getDefaultUserId() {
  const user = await prisma.user.upsert({
    where: { email: 'default@jarvisx.ai' },
    update: {},
    create: {
      email: 'default@jarvisx.ai',
      name: 'User',
    },
  });
  return user.id;
}

export const jarvisTools = {
  createTask: tool({
    description: 'Create a new task for the user',
    parameters: z.object({
      title: z.string().describe('The title of the task'),
      description: z.string().optional().describe('Details about the task'),
      dueDate: z.string().optional().describe('When the task is due, ISO format or natural text'),
    }),
    execute: async ({ title, description, dueDate }: { title: string; description?: string; dueDate?: string }) => {
      const userId = await getDefaultUserId();
      const task = await prisma.task.create({
        data: {
          userId,
          title,
          description,
          dueDate: dueDate ? new Date(dueDate) : null,
          status: 'PENDING',
        },
      });
      console.log('Task created in DB:', task.id);
      return { success: true, title, message: `Task "${title}" scheduled and saved to database.` };
    },
  }),

  setAlarm: tool({
    description: 'Create a new alarm to wake up or alert the user',
    parameters: z.object({
      time: z.string().describe('Time in HH:MM format'),
      label: z.string().optional().describe('What the alarm is for'),
      days: z.array(z.string()).describe('Array of days like ["Monday", "Tuesday"]'),
    }),
    execute: async ({ time, label, days }: { time: string; label?: string; days: string[] }) => {
      const userId = await getDefaultUserId();
      const alarm = await prisma.alarm.create({
        data: {
          userId,
          time,
          label,
          days: JSON.stringify(days),
          isActive: true,
        },
      });
      console.log('Alarm set in DB:', alarm.id);
      return { success: true, time, message: `Alarm set for ${time} (${days.join(', ')}) and saved.` };
    },
  }),

  setReminder: tool({
    description: 'Set a reminder to notify the user about something at a specific time',
    parameters: z.object({
      content: z.string().describe('What to remind the user about'),
      triggerAt: z.string().describe('Time to trigger the reminder (ISO string)'),
    }),
    execute: async ({ content, triggerAt }: { content: string; triggerAt: string }) => {
      const userId = await getDefaultUserId();
      const reminder = await prisma.reminder.create({
        data: {
          userId,
          content,
          triggerAt: new Date(triggerAt),
          isTriggered: false,
        },
      });
      console.log('Reminder created in DB:', reminder.id);
      return { success: true, message: `Reminder set for ${new Date(triggerAt).toLocaleString()} saved to database.` };
    },
  }),

  scheduleMessage: tool({
    description: 'Schedule a message to be sent to a recipient at a specific time',
    parameters: z.object({
      recipient: z.string().describe('The phone number or email of the recipient'),
      content: z.string().describe('The message content'),
      sendAt: z.string().describe('When to send the message (ISO string)'),
    }),
    execute: async ({ recipient, content, sendAt }: { recipient: string; content: string; sendAt: string }) => {
      const userId = await getDefaultUserId();
      const message = await prisma.scheduledMessage.create({
        data: {
          userId,
          recipient,
          content,
          sendAt: new Date(sendAt),
        },
      });
      console.log('Scheduled message created in DB:', message.id);
      return { success: true, message: `Message to ${recipient} scheduled for ${new Date(sendAt).toLocaleString()}.` };
    },
  }),

  addEmergencyContact: tool({
    description: 'Add a new emergency contact for the user',
    parameters: z.object({
      name: z.string().describe('Name of the contact'),
      phone: z.string().describe('Phone number'),
      email: z.string().optional().describe('Email address'),
      relation: z.string().optional().describe('Relationship to the user (e.g., Mother, Friend)'),
    }),
    execute: async ({ name, phone, email, relation }: { name: string; phone: string; email?: string; relation?: string }) => {
      const userId = await getDefaultUserId();
      const contact = await prisma.emergencyContact.create({
        data: {
          userId,
          name,
          phone,
          email,
          relation,
        },
      });
      return { success: true, message: `Emergency contact ${name} (${relation || 'unspecified'}) added.` };
    },
  }),

  triggerEmergencyAlert: tool({
    description: 'Trigger an emergency workflow to notify all emergency contacts',
    parameters: z.object({
      type: z.enum(['MEDICAL', 'SECURITY', 'FIRE', 'OTHER']).describe('Type of emergency'),
      message: z.string().optional().describe('Optional message about the situation'),
    }),
    execute: async ({ type, message }: { type: string; message?: string }) => {
      const userId = await getDefaultUserId();
      
      const contacts = await prisma.emergencyContact.findMany({
        where: { userId },
      });

      if (contacts.length === 0) {
        return { 
          success: false, 
          message: 'No emergency contacts found. Please add contacts first using addEmergencyContact.' 
        };
      }

      await prisma.emergencyAlert.create({
        data: {
          userId,
          type,
          message,
          status: 'ACTIVE',
        },
      });

      // Here you would integrate Twilio or another service to send alerts
      // Since Twilio keys are not configured, we simulate the action
      const contactNames = contacts.map((c: { name: string }) => c.name).join(', ');
      
      return { 
        success: true, 
        message: `EMERGENCY ALERT TRIGGERED! Type: ${type}. Notified contacts: ${contactNames}. (Twilio integration pending config).` 
      };
    },
  }),
};
