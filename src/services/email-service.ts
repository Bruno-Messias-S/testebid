
// This is a mock service that would be replaced with real email functionality in production
// It would connect to an email service provider like SendGrid, Mailjet, etc.

export interface EmailOptions {
  to: string | string[];
  subject: string;
  body: string;
}

export const sendEmail = async (options: EmailOptions): Promise<boolean> => {
  console.log('Sending email:', options);
  
  // Simulate API call to email service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true); // Success
    }, 1000);
  });
};

export const sendBidNotification = async (userEmail: string, bidId: string, bidTitle: string): Promise<boolean> => {
  const options: EmailOptions = {
    to: userEmail,
    subject: `Nova concorrência disponível: ${bidId}`,
    body: `
      <p>Olá,</p>
      <p>Uma nova concorrência está disponível para sua participação:</p>
      <p><strong>ID da Concorrência:</strong> ${bidId}</p>
      <p><strong>Título:</strong> ${bidTitle}</p>
      <p>Entre na plataforma para mais detalhes e enviar sua proposta.</p>
      <p>Atenciosamente,<br/>Equipe Freight Bidding</p>
    `
  };
  
  return sendEmail(options);
};

export const sendDeadlineReminder = async (
  userEmail: string, 
  bidId: string, 
  bidTitle: string, 
  daysRemaining: number
): Promise<boolean> => {
  const options: EmailOptions = {
    to: userEmail,
    subject: `Lembrete: ${daysRemaining} dias para o encerramento da concorrência ${bidId}`,
    body: `
      <p>Olá,</p>
      <p>Esta é uma mensagem de lembrete:</p>
      <p>Faltam apenas <strong>${daysRemaining} dias</strong> para o encerramento da concorrência:</p>
      <p><strong>ID da Concorrência:</strong> ${bidId}</p>
      <p><strong>Título:</strong> ${bidTitle}</p>
      <p>Não perca a oportunidade de enviar sua proposta!</p>
      <p>Atenciosamente,<br/>Equipe Freight Bidding</p>
    `
  };
  
  return sendEmail(options);
};

// Function to schedule deadline reminders
export const scheduleDeadlineReminders = (
  bidId: string,
  bidTitle: string,
  endDate: Date,
  supplierEmails: string[]
): void => {
  const now = new Date();
  const endDateTime = endDate.getTime();
  const nowTime = now.getTime();
  
  // Time until deadline in milliseconds
  const timeUntilDeadline = endDateTime - nowTime;
  
  // 10 days in milliseconds
  const tenDaysMs = 10 * 24 * 60 * 60 * 1000;
  // 5 days in milliseconds
  const fiveDaysMs = 5 * 24 * 60 * 60 * 1000;
  
  // Schedule 10-day reminder if more than 10 days remain
  if (timeUntilDeadline > tenDaysMs) {
    const timeUntilTenDayReminder = timeUntilDeadline - tenDaysMs;
    setTimeout(() => {
      supplierEmails.forEach(email => {
        sendDeadlineReminder(email, bidId, bidTitle, 10);
      });
    }, timeUntilTenDayReminder);
  }
  
  // Schedule 5-day reminder if more than 5 days remain
  if (timeUntilDeadline > fiveDaysMs) {
    const timeUntilFiveDayReminder = timeUntilDeadline - fiveDaysMs;
    setTimeout(() => {
      supplierEmails.forEach(email => {
        sendDeadlineReminder(email, bidId, bidTitle, 5);
      });
    }, timeUntilFiveDayReminder);
  }
  
  console.log(`Deadline reminders scheduled for bid ${bidId}`);
};

// Export a service object for easy importing
export const EmailService = {
  sendEmail,
  sendBidNotification,
  sendDeadlineReminder,
  scheduleDeadlineReminders
};

export default EmailService;
