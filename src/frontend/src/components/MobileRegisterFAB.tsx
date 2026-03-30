import { Button } from "@/components/ui/button";

export default function MobileRegisterFAB() {
  const handleRegister = () => {
    const el = document.querySelector("#register");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 left-0 right-0 flex justify-center z-40 md:hidden">
      <Button
        onClick={handleRegister}
        className="bg-primary text-primary-foreground font-display font-bold px-8 py-5 rounded-full shadow-gold-md text-base uppercase tracking-wide hover:bg-primary/90 transition-all"
        data-ocid="fab.primary_button"
      >
        ⚡ Register Now
      </Button>
    </div>
  );
}
