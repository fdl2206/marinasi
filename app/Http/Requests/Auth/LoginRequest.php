<?php

namespace App\Http\Requests\Auth;

use Illuminate\Auth\Events\Lockout;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class LoginRequest extends FormRequest
{
    public const MAX_ATTEMPTS_BEFORE_LOCKOUT = 5;

    public const LOCKOUT_DURATIONS_SECONDS = [60, 300, 900, 1800];

    private const ATTEMPTS_TTL_SECONDS = 86400;

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ];
    }

    /**
     * Attempt to authenticate the request's credentials.
     *
     * @throws ValidationException
     */
    public function authenticate(): void
    {
        $this->ensureIsNotRateLimited();

        $key = $this->throttleKey();
        $attemptsKey = self::attemptsCacheKey($key);

        if (! Auth::attempt($this->only('email', 'password'), $this->boolean('remember'))) {
            $attempts = (int) Cache::get($attemptsKey, 0) + 1;
            Cache::put($attemptsKey, $attempts, self::ATTEMPTS_TTL_SECONDS);

            if ($attempts >= self::MAX_ATTEMPTS_BEFORE_LOCKOUT) {
                $tierIndex = min($attempts - self::MAX_ATTEMPTS_BEFORE_LOCKOUT, count(self::LOCKOUT_DURATIONS_SECONDS) - 1);
                $duration = self::LOCKOUT_DURATIONS_SECONDS[$tierIndex];

                Cache::put(self::lockedUntilCacheKey($key), now()->getTimestamp() + $duration, $duration + 5);
                event(new Lockout($this));

                throw ValidationException::withMessages([
                    'email' => self::lockoutMessage($duration),
                    'lockout_seconds' => (string) $duration,
                ]);
            }

            $remainingAttempts = self::MAX_ATTEMPTS_BEFORE_LOCKOUT - $attempts;
            $message = $remainingAttempts === 1
                ? 'Email atau kata sandi salah. Sisa 1 percobaan sebelum login dikunci sementara.'
                : trans('auth.failed');

            throw ValidationException::withMessages([
                'email' => $message,
            ]);
        }

        if (! Auth::user()?->is_active) {
            Auth::logout();

            throw ValidationException::withMessages([
                'email' => 'Akun Anda telah dinonaktifkan. Silakan hubungi pengelola CV. Putra Nugraha.',
            ]);
        }

        self::clearLockout((string) $this->string('email'), (string) $this->ip());
    }

    /**
     * Ensure the login request is not rate limited.
     *
     * @throws ValidationException
     */
    public function ensureIsNotRateLimited(): void
    {
        $key = $this->throttleKey();
        $lockedUntil = (int) Cache::get(self::lockedUntilCacheKey($key), 0);
        $remaining = $lockedUntil - now()->getTimestamp();

        if ($remaining > 0) {
            event(new Lockout($this));

            throw ValidationException::withMessages([
                'email' => self::lockoutMessage($remaining),
                'lockout_seconds' => (string) $remaining,
            ]);
        }
    }

    /**
     * Get the rate limiting throttle key for the request.
     */
    public function throttleKey(): string
    {
        return self::throttleKeyFor((string) $this->string('email'), (string) $this->ip());
    }

    public static function throttleKeyFor(string $email, string $ip): string
    {
        return Str::transliterate(Str::lower(trim($email)).'|'.$ip);
    }

    public static function clearLockout(string $email, string $ip): void
    {
        $key = self::throttleKeyFor($email, $ip);

        Cache::forget(self::attemptsCacheKey($key));
        Cache::forget(self::lockedUntilCacheKey($key));
        RateLimiter::clear($key);
    }

    private static function attemptsCacheKey(string $key): string
    {
        return 'login_attempts:'.sha1($key);
    }

    private static function lockedUntilCacheKey(string $key): string
    {
        return 'login_locked_until:'.sha1($key);
    }

    private static function lockoutMessage(int $seconds): string
    {
        $seconds = max(1, $seconds);
        $minutes = intdiv($seconds, 60);
        $remSeconds = $seconds % 60;

        if ($minutes > 0 && $remSeconds > 0) {
            $formatted = "{$minutes} menit {$remSeconds} detik";
        } elseif ($minutes > 0) {
            $formatted = "{$minutes} menit";
        } else {
            $formatted = "{$remSeconds} detik";
        }

        return "Terlalu banyak percobaan masuk yang gagal. Coba lagi dalam {$formatted} atau atur ulang kata sandi Anda sekarang.";
    }
}
