import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clapperboard,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_INFO } from '../data/portfolio';

interface FormValues {
  name: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  subject?: string;
  message?: string;
}

interface ContactSectionProps {
  prefilledSubject?: string;
}

export function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSubmission, setPreparedSubmission] = useState<FormValues | null>(
    null
  );
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (!prefilledSubject) return;
    setPreparedSubmission(null);
    setValues((prev) => ({ ...prev, subject: prefilledSubject }));
    setErrors((prev) => ({ ...prev, subject: undefined }));
  }, [prefilledSubject]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'اكتب اسمك الأول.';
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = 'اكتب عايز إيه في كلمتين.';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'احكيلي شوية أكتر عن الفيديو.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setPreparedSubmission({
      name: values.name.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.whatsappNumber);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyPreparedMessage = async () => {
    if (!preparedSubmission) return;
    const formatted = `الاسم: ${preparedSubmission.name}\nعايز: ${preparedSubmission.subject}\n\n${preparedSubmission.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildWhatsappHref = (data: FormValues) => {
    const text = encodeURIComponent(
      `أهلاً يوسف، أنا ${data.name}\nعايز: ${data.subject}\n\n${data.message}`
    );
    return `${CONTACT_INFO.whatsappHref}?text=${text}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-22 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* WhatsApp-Only Big Number Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4688BD] dark:text-[#83D7EA] mb-3">
                <MessageCircle className="w-4 h-4" />
                <span>كلمني</span>
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.14] tracking-tight text-[#304B8E] dark:text-[#F0EFE0] text-balance">
                {CONTACT_INFO.headline}
              </h2>
              <p className="mt-4 text-lg text-[#304B8E]/80 dark:text-[#F0EFE0]/76">
                {CONTACT_INFO.subtext}
              </p>
            </div>

            {/* Big Featured WhatsApp Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="rounded-3xl bg-[#304B8E] dark:bg-gradient-to-br dark:from-[#16254C] dark:to-[#121D3A] text-[#F0EFE0] p-7 sm:p-9 shadow-[0_24px_54px_-24px_rgba(48,75,142,0.48)] dark:shadow-[0_28px_64px_-24px_rgba(0,0,0,0.75)] border border-[#304B8E] dark:border-[#83D7EA]/30 flex flex-col gap-6 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#83D7EA]">
                  <Phone className="w-4 h-4" />
                  <span>واتساب</span>
                </span>
                <span className="w-12 h-12 rounded-2xl bg-[#83D7EA] text-[#0B1226] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </span>
              </div>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-display font-bold text-[clamp(1.5rem,3vw,2.4rem)] text-[#F0EFE0] hover:text-[#83D7EA] transition-colors tracking-tight tabular-nums whitespace-nowrap block text-right"
              >
                {CONTACT_INFO.whatsappNumber}
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#83D7EA] text-[#0B1226] font-bold text-sm sm:text-base hover:bg-[#F0EFE0] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>افتح واتساب</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="انسخ الرقم"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-[#F0EFE0]/12 border border-[#F0EFE0]/22 text-sm font-semibold text-[#F0EFE0] hover:bg-[#F0EFE0]/22 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-4 h-4 text-[#83D7EA]" />
                      <span>اتنسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>انسخ الرقم</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Clean WhatsApp Message Form (No Email Field) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="w-full rounded-3xl border border-[#304B8E]/16 dark:border-[#83D7EA]/20 bg-[#F0EFE0] md:bg-[#F0EFE0]/92 dark:bg-[#121D3A] md:dark:bg-[#121D3A]/90 md:backdrop-blur-sm p-6 sm:p-9 shadow-[0_18px_44px_-28px_rgba(48,75,142,0.3)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.72)] overflow-hidden flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!preparedSubmission ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#304B8E] dark:text-[#F0EFE0] mb-1.5"
                      >
                        <User className="w-4 h-4 text-[#4688BD] dark:text-[#83D7EA]" />
                        <span>اسمك</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="اسمك إيه؟"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#F0EFE0] dark:bg-[#0B1226] border border-[#304B8E]/25 dark:border-[#83D7EA]/25 text-[#304B8E] dark:text-[#F0EFE0] placeholder:text-[#304B8E]/45 dark:placeholder:text-[#F0EFE0]/40 focus:border-[#4688BD] dark:focus:border-[#83D7EA] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#304B8E] dark:text-[#83D7EA]">
                          <AlertCircle className="w-3.5 h-3.5 text-[#4688BD] dark:text-[#83D7EA] shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#304B8E] dark:text-[#F0EFE0] mb-1.5"
                      >
                        <Clapperboard className="w-4 h-4 text-[#4688BD] dark:text-[#83D7EA]" />
                        <span>عايز إيه؟</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={values.subject}
                        onChange={(e) => {
                          setValues({ ...values, subject: e.target.value });
                          if (errors.subject) setErrors({ ...errors, subject: undefined });
                        }}
                        aria-invalid={Boolean(errors.subject)}
                        placeholder="ريلز، إعلان، ولا فيديو يوتيوب؟"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#F0EFE0] dark:bg-[#0B1226] border border-[#304B8E]/25 dark:border-[#83D7EA]/25 text-[#304B8E] dark:text-[#F0EFE0] placeholder:text-[#304B8E]/45 dark:placeholder:text-[#F0EFE0]/40 focus:border-[#4688BD] dark:focus:border-[#83D7EA] focus:outline-none transition-colors"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#304B8E] dark:text-[#83D7EA]">
                          <AlertCircle className="w-3.5 h-3.5 text-[#4688BD] dark:text-[#83D7EA] shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#304B8E] dark:text-[#F0EFE0] mb-1.5"
                      >
                        <MessageCircle className="w-4 h-4 text-[#4688BD] dark:text-[#83D7EA]" />
                        <span>تفاصيل الفيديو</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => {
                          setValues({ ...values, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        aria-invalid={Boolean(errors.message)}
                        placeholder="احكيلي فكرتك أو نوع الفيديو اللي عايزه..."
                        className="w-full px-4 py-3.5 rounded-xl bg-[#F0EFE0] dark:bg-[#0B1226] border border-[#304B8E]/25 dark:border-[#83D7EA]/25 text-[#304B8E] dark:text-[#F0EFE0] placeholder:text-[#304B8E]/45 dark:placeholder:text-[#F0EFE0]/40 focus:border-[#4688BD] dark:focus:border-[#83D7EA] focus:outline-none transition-colors resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#304B8E] dark:text-[#83D7EA]">
                          <AlertCircle className="w-3.5 h-3.5 text-[#4688BD] dark:text-[#83D7EA] shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#304B8E] text-[#F0EFE0] hover:bg-[#4688BD] dark:bg-[#83D7EA] dark:text-[#0B1226] dark:hover:bg-[#F0EFE0] font-bold text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>جهّز الرسالة للواتساب</span>
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.97, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-7 h-7 text-[#4688BD] dark:text-[#83D7EA] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display font-bold text-2xl text-[#304B8E] dark:text-[#F0EFE0]">
                          تمام كده، الرسالة جاهزة!
                        </h3>
                        <p className="mt-1 text-sm text-[#304B8E]/80 dark:text-[#F0EFE0]/76">
                          اضغط الزر تحت عشان تفتح الشات على واتساب وتبعتها فوراً:
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#83D7EA]/18 dark:bg-[#0B1226]/70 border border-[#4688BD]/30 dark:border-[#83D7EA]/25 p-4 space-y-2 text-sm text-[#304B8E] dark:text-[#F0EFE0]">
                      <p>
                        <span className="font-semibold text-[#304B8E] dark:text-[#83D7EA]">من:</span>{' '}
                        {preparedSubmission.name}
                      </p>
                      <p>
                        <span className="font-semibold text-[#304B8E] dark:text-[#83D7EA]">عايز:</span>{' '}
                        {preparedSubmission.subject}
                      </p>
                      <p className="pt-2 border-t border-[#304B8E]/12 dark:border-[#83D7EA]/15 whitespace-pre-wrap text-[#304B8E]/85 dark:text-[#F0EFE0]/82">
                        {preparedSubmission.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsappHref(preparedSubmission)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#304B8E] text-[#F0EFE0] hover:bg-[#4688BD] dark:bg-[#83D7EA] dark:text-[#0B1226] dark:hover:bg-[#F0EFE0] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>ابعت على واتساب</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyPreparedMessage}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#83D7EA] text-[#304B8E] hover:bg-[#83D7EA]/80 dark:bg-[#19284F] dark:text-[#F0EFE0] dark:border dark:border-[#83D7EA]/30 dark:hover:bg-[#223668] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>اتنسخت</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>انسخها</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPreparedSubmission(null);
                          setValues({
                            name: '',
                            subject: '',
                            message: '',
                          });
                        }}
                        className="px-4 py-3 text-sm font-medium text-[#304B8E]/75 hover:text-[#304B8E] dark:text-[#F0EFE0]/70 dark:hover:text-[#F0EFE0] transition-colors cursor-pointer"
                      >
                        رسالة جديدة
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
