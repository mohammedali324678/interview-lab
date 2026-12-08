class Notifier
{
    send(message)
    {
        throw new Error("Implement Send methid");
    }
}
class EmailNotifier extends Notifier
{
    send(message){
        console.log("Email:",message);
    }
}
class SmsNotifier extends Notifier
{
    send(message)
    {
        console.log("sms:",message);
    }
}
class NotificationService
{
    constructor(notifier)
    {
        this.notifier=notifier;
    }
    notify(message)
    {
        this.notifier.send(message);
    }
}
const email=new NotificationService(new EmailNotifier());
const sms=new NotificationService(new SmsNotifier());

email.notify("implementes email ");
sms.notify("implementes sms ");