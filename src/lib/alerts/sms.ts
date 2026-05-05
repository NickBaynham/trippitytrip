export type SmsAlertPayload = {
  to: string;
  message: string;
  tripId: string;
  alertId?: string;
};

export async function sendSmsAlert(payload: SmsAlertPayload): Promise<boolean> {
  // TODO: Integrate with AWS End User Messaging SMS / Pinpoint SMS Voice v2
  // Uses environment variables: AWS_REGION, AWS_SMS_ORIGINATION_ID
  console.log("SMS alert placeholder triggered:", payload);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 500);
  });
}
