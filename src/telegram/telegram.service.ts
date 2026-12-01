import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TelegramService {
  constructor(private readonly configService: ConfigService) {}
  async enviarMensaje(chatId: string, message: string) {
    const gatewayUrl = this.configService.get<string>('telegram.gatewayUrl');
    const clientId = this.configService.get<string>(
      'telegram.cfAccessClientId',
    );
    const clientSecret = this.configService.get<string>(
      'telegram.cfAccessClientSecret',
    );

    if (!gatewayUrl || !clientId || !clientSecret) {
      throw new Error('Telegram configuration is missing');
    }

    const response = await fetch(gatewayUrl, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'CF-Access-Client-Id': clientId,
        'CF-Access-Client-Secret': clientSecret,
      },
      body: JSON.stringify({
        chatId: chatId,
        message: message,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      return null;
    }

    return data;
  }
}
