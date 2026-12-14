<?php

namespace App\Mail\Transports;

use Illuminate\Support\Facades\Http;
use Symfony\Component\Mailer\Exception\TransportException;
use Symfony\Component\Mailer\SentMessage;
use Symfony\Component\Mailer\Transport\AbstractTransport;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\MessageConverter;

class BrevoApiTransport extends AbstractTransport
{
    public function __construct(
        private readonly string $apiKey,
        private readonly string $endpoint = 'https://api.brevo.com/v3/smtp/email',
    ) {
        parent::__construct();
    }

    protected function doSend(SentMessage $message): void
    {
        if (trim($this->apiKey) === '') {
            throw new TransportException('BREVO_API_KEY belum dikonfigurasi.');
        }

        $email = MessageConverter::toEmail($message->getOriginalMessage());

        $from = $email->getFrom()[0] ?? null;
        $sender = $from instanceof Address
            ? $this->formatAddress($from)
            : $this->formatAddress(new Address(
                (string) (config('mail.from.address') ?: 'hello@example.com'),
                (string) (config('mail.from.name') ?? ''),
            ));

        $payload = [
            'sender' => $sender,
            'to' => $this->formatAddresses($email->getTo()),
            'subject' => $email->getSubject() ?? '',
        ];

        $cc = $this->formatAddresses($email->getCc());
        if ($cc !== []) {
            $payload['cc'] = $cc;
        }

        $bcc = $this->formatAddresses($email->getBcc());
        if ($bcc !== []) {
            $payload['bcc'] = $bcc;
        }

        $replyTo = $email->getReplyTo()[0] ?? null;
        if ($replyTo instanceof Address) {
            $payload['replyTo'] = $this->formatAddress($replyTo);
        }

        $htmlContent = $email->getHtmlBody();
        if (is_string($htmlContent) && $htmlContent !== '') {
            $payload['htmlContent'] = $htmlContent;
        }

        $textContent = $email->getTextBody();
        if (is_string($textContent) && $textContent !== '') {
            $payload['textContent'] = $textContent;
        }

        $response = Http::acceptJson()
            ->asJson()
            ->timeout(15)
            ->withHeaders(['api-key' => $this->apiKey])
            ->post($this->endpoint, $payload);

        if ($response->failed()) {
            throw new TransportException(
                'Brevo API gagal mengirim email (HTTP '.$response->status().'): '.$response->body()
            );
        }
    }

    /**
     * @param  array<int, Address>  $addresses
     * @return array<int, array{email: string, name?: string}>
     */
    private function formatAddresses(array $addresses): array
    {
        return array_values(array_map(
            fn (Address $address): array => $this->formatAddress($address),
            $addresses,
        ));
    }

    /**
     * @return array{email: string, name?: string}
     */
    private function formatAddress(Address $address): array
    {
        $formatted = ['email' => $address->getAddress()];

        if ($address->getName() !== '') {
            $formatted['name'] = $address->getName();
        }

        return $formatted;
    }

    public function __toString(): string
    {
        return 'brevo';
    }
}
