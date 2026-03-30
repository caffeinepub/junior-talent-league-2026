import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Gender, PassType } from "../backend";
import {
  useSubmitParentPassBooking,
  useSubmitParticipantRegistration,
} from "../hooks/useQueries";

const SCHOOLS = [
  "Delhi Public School",
  "Oakridge International School",
  "Vignan",
  "Sri Chaitanya",
  "Narayana",
  "Timpany School",
  "Visakha Valley School",
  "Little Angels School",
  "Bethany High School",
  "Pollocks School",
  "Others",
];

const GROUP_A = [
  { icon: "🎨", name: "Drawing / Coloring" },
  { icon: "🎵", name: "Rhymes Recitation" },
  { icon: "👗", name: "Fancy Dress" },
  { icon: "🏃", name: "Running (50m)" },
  { icon: "💃", name: "Simple Dance" },
  { icon: "📖", name: "Storytelling" },
  { icon: "😄", name: "Kids Comedy Show" },
];

const GROUP_B = [
  { icon: "🖌️", name: "Drawing / Painting" },
  { icon: "🧠", name: "Quiz (Basic GK)" },
  { icon: "♟️", name: "Chess" },
  { icon: "🏃", name: "Running (100m / Relay)" },
  { icon: "🎤", name: "Singing" },
  { icon: "💃", name: "Dancing" },
  { icon: "🎙️", name: "Public Speaking" },
  { icon: "✍️", name: "Handwriting Competition" },
  { icon: "🎭", name: "Skits" },
];

const GROUP_C = [
  { icon: "🏏", name: "Cricket" },
  { icon: "🏀", name: "Basketball" },
  { icon: "🏐", name: "Volleyball" },
  { icon: "🏃", name: "Running (100m)" },
  { icon: "🏃", name: "Running (200m)" },
  { icon: "🗣️", name: "Debate" },
  { icon: "📚", name: "Advanced Quiz" },
  { icon: "♟️", name: "Chess" },
  { icon: "🌍", name: "GK Competition" },
  { icon: "🎤", name: "Singing" },
  { icon: "💃", name: "Dance" },
  { icon: "🎸", name: "Instrumental Music" },
  { icon: "🎭", name: "Skits" },
  { icon: "👗", name: "Fashion Show" },
];

function getActivities(classNum: number) {
  if (classNum >= 1 && classNum <= 3) return GROUP_A;
  if (classNum >= 4 && classNum <= 6) return GROUP_B;
  if (classNum >= 7 && classNum <= 9) return GROUP_C;
  return [];
}

function getGroupLabel(classNum: number) {
  if (classNum >= 1 && classNum <= 3) return "Group A";
  if (classNum >= 4 && classNum <= 6) return "Group B";
  if (classNum >= 7 && classNum <= 9) return "Group C";
  return "";
}

// ---- Student Registration Form ----
function StudentForm() {
  const [studentName, setStudentName] = useState("");
  const [classNum, setClassNum] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [school, setSchool] = useState("");
  const [branch, setBranch] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [extraParents, setExtraParents] = useState("0");
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  const mutation = useSubmitParticipantRegistration();
  const activities = classNum ? getActivities(Number.parseInt(classNum)) : [];

  const toggleActivity = (name: string) => {
    setSelectedActivities((prev) =>
      prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name],
    );
  };

  const handleClassChange = (val: string) => {
    setClassNum(val);
    setSelectedActivities([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !classNum || !age || !parentName || !phone || !school) {
      toast.error("Please fill all required fields.");
      return;
    }
    try {
      await mutation.mutateAsync({
        studentName,
        schoolClass: BigInt(Number.parseInt(classNum)),
        age: BigInt(Number.parseInt(age)),
        gender: (gender as Gender) || Gender.other,
        schoolName: school,
        branch,
        parentName,
        phoneNumber: phone,
        whatsappNumber: whatsapp,
        selectedActivities,
        extraParentsCount: BigInt(Number.parseInt(extraParents) || 0),
        registrationFee: BigInt(499),
        timestamp: BigInt(Date.now()),
      });
      setSuccess(true);
      toast.success("Registration successful! 🎉 Welcome to JTL 2026!");
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
        data-ocid="student_registration.success_state"
      >
        <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
        <h3 className="font-display font-bold text-2xl text-foreground mb-2">
          Registration Confirmed! 🎉
        </h3>
        <p className="text-muted-foreground mb-6">
          We'll contact you on WhatsApp/Phone with event details.
        </p>
        <Button
          onClick={() => {
            setSuccess(false);
            setStudentName("");
            setClassNum("");
            setAge("");
            setPhone("");
            setParentName("");
            setSchool("");
          }}
          variant="outline"
          className="border-primary text-primary hover:bg-primary/10"
        >
          Register Another Student
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Pricing info */}
      <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-display font-bold text-2xl gradient-text">
            ₹499{" "}
            <span className="text-base font-normal text-muted-foreground">
              / student
            </span>
          </span>
          <span className="section-label bg-primary/20 border border-primary/30 px-3 py-1 rounded-full text-xs">
            Includes
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-1 text-xs text-muted-foreground">
          <li>✅ Event Participation</li>
          <li>✅ Event Jersey</li>
          <li>✅ Certificate</li>
          <li>✅ Prize Eligibility</li>
          <li>✅ 1 Free Parent Entry</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="studentName" className="text-foreground font-medium">
            Student Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="studentName"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter student's full name"
            className="bg-muted border-input focus:border-primary"
            data-ocid="student_registration.input"
            required
          />
        </div>

        <div className="space-y-2">
          <Label className="text-foreground font-medium">
            Class <span className="text-destructive">*</span>
          </Label>
          <Select onValueChange={handleClassChange} value={classNum}>
            <SelectTrigger
              className="bg-muted border-input"
              data-ocid="student_registration.select"
            >
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 9 }, (_, i) => i + 1).map((c) => (
                <SelectItem key={c} value={String(c)}>
                  Class {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="age" className="text-foreground font-medium">
            Age <span className="text-destructive">*</span>
          </Label>
          <Input
            id="age"
            type="number"
            min={4}
            max={16}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
            className="bg-muted border-input"
            data-ocid="student_registration.input"
            required
          />
        </div>

        <div className="space-y-2">
          <Label className="text-foreground font-medium">Gender</Label>
          <Select onValueChange={setGender} value={gender}>
            <SelectTrigger
              className="bg-muted border-input"
              data-ocid="student_registration.select"
            >
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={Gender.male}>Male</SelectItem>
              <SelectItem value={Gender.female}>Female</SelectItem>
              <SelectItem value={Gender.other}>Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-foreground font-medium">
            School <span className="text-destructive">*</span>
          </Label>
          <Select onValueChange={setSchool} value={school}>
            <SelectTrigger
              className="bg-muted border-input"
              data-ocid="student_registration.select"
            >
              <SelectValue placeholder="Select school" />
            </SelectTrigger>
            <SelectContent>
              {SCHOOLS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="branch" className="text-foreground font-medium">
            Branch
          </Label>
          <Input
            id="branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            placeholder="School branch / location"
            className="bg-muted border-input"
            data-ocid="student_registration.input"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="parentName" className="text-foreground font-medium">
            Parent Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="parentName"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="Parent / guardian name"
            className="bg-muted border-input"
            data-ocid="student_registration.input"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-foreground font-medium">
            Phone Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="bg-muted border-input"
            data-ocid="student_registration.input"
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="whatsapp" className="text-foreground font-medium">
            WhatsApp Number
          </Label>
          <Input
            id="whatsapp"
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="WhatsApp number (if different)"
            className="bg-muted border-input"
            data-ocid="student_registration.input"
          />
        </div>
      </div>

      {/* Dynamic Activity Selection */}
      {activities.length > 0 && (
        <div className="space-y-3">
          <Label className="text-foreground font-medium">
            Activities — {getGroupLabel(Number.parseInt(classNum))} (Select all
            that apply)
          </Label>
          <p className="text-xs text-muted-foreground">
            Activities based on selected class/group
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activities.map((act) => {
              const isSelected = selectedActivities.includes(act.name);
              return (
                <button
                  key={act.name}
                  type="button"
                  onClick={() => toggleActivity(act.name)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-primary/20 border-primary text-foreground"
                      : "bg-muted border-input text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                  data-ocid="student_registration.checkbox"
                >
                  <span className="text-xl">{act.icon}</span>
                  <span>{act.name}</span>
                  {isSelected && (
                    <span className="ml-auto text-primary">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="extraParents" className="text-foreground font-medium">
          Number of Extra Parents
        </Label>
        <Input
          id="extraParents"
          type="number"
          min={0}
          max={5}
          value={extraParents}
          onChange={(e) => setExtraParents(e.target.value)}
          className="bg-muted border-input w-32"
          data-ocid="student_registration.input"
        />
        <p className="text-xs text-muted-foreground">
          First parent entry is FREE. Additional parents: ₹299 each.
        </p>
      </div>

      <Button
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-primary text-primary-foreground font-display font-bold text-base py-6 rounded-xl uppercase tracking-wide hover:bg-primary/90 hover:shadow-gold-sm transition-all"
        data-ocid="student_registration.submit_button"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Registering...
          </>
        ) : (
          "Register for Participation →"
        )}
      </Button>
    </form>
  );
}

// ---- Parent Pass Form ----
function ParentPassForm() {
  const [passType, setPassType] = useState<PassType | "">("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [entries, setEntries] = useState("1");
  const [childName, setChildName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [success, setSuccess] = useState(false);

  const mutation = useSubmitParentPassBooking();

  const passPrice = passType === PassType.premium ? 499 : 299;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !phone || !passType || !entries) {
      toast.error("Please fill all required fields and select a pass type.");
      return;
    }
    try {
      await mutation.mutateAsync({
        parentName,
        phoneNumber: phone,
        passType: passType as PassType,
        numberOfEntries: BigInt(Number.parseInt(entries) || 1),
        passPrice: BigInt(passPrice),
        timestamp: BigInt(Date.now()),
        childName: childName || undefined,
        schoolName: schoolName || undefined,
      });
      setSuccess(true);
      toast.success("Pass booked successfully! 🎟️");
    } catch {
      toast.error("Booking failed. Please try again.");
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
        data-ocid="parent_pass.success_state"
      >
        <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
        <h3 className="font-display font-bold text-2xl text-foreground mb-2">
          Pass Booked! 🎟️
        </h3>
        <p className="text-muted-foreground mb-6">
          Your {passType === PassType.premium ? "Premium" : "Basic"} Pass has
          been confirmed.
        </p>
        <Button
          onClick={() => {
            setSuccess(false);
            setParentName("");
            setPhone("");
            setPassType("");
          }}
          variant="outline"
          className="border-primary text-primary hover:bg-primary/10"
        >
          Book Another Pass
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Pass type selection */}
      <div className="space-y-3">
        <Label className="text-foreground font-medium">
          Select Pass Type <span className="text-destructive">*</span>
        </Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Basic Pass */}
          <button
            type="button"
            onClick={() => setPassType(PassType.basic)}
            className={`p-5 rounded-xl border text-left transition-all ${
              passType === PassType.basic
                ? "bg-primary/20 border-primary"
                : "bg-muted border-input hover:border-primary/50"
            }`}
            data-ocid="parent_pass.radio"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-xl gradient-text">
                ₹299
              </span>
              <span className="section-label bg-muted-foreground/20 px-2 py-0.5 rounded-full text-[10px]">
                Basic
              </span>
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>✅ Event Entry</li>
              <li>✅ General Seating</li>
              <li>✅ All Performances Access</li>
            </ul>
          </button>

          {/* Premium Pass */}
          <button
            type="button"
            onClick={() => setPassType(PassType.premium)}
            className={`p-5 rounded-xl border text-left transition-all relative ${
              passType === PassType.premium
                ? "bg-primary/20 border-primary gold-glow"
                : "bg-muted border-input hover:border-primary/50"
            }`}
            data-ocid="parent_pass.radio"
          >
            <div className="absolute -top-2 -right-2">
              <span className="section-label bg-primary text-primary-foreground px-2 py-0.5 rounded-full text-[10px]">
                ⭐ Premium
              </span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-xl gradient-text">
                ₹499
              </span>
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>✅ Priority Front-Row Seating</li>
              <li>✅ Complimentary Snacks</li>
              <li>✅ Free Child Photo (Digital)</li>
              <li>✅ Gift / Souvenir</li>
            </ul>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label
            htmlFor="pp-parentName"
            className="text-foreground font-medium"
          >
            Parent Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="pp-parentName"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="Your full name"
            className="bg-muted border-input"
            data-ocid="parent_pass.input"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pp-phone" className="text-foreground font-medium">
            Phone Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="pp-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="bg-muted border-input"
            data-ocid="parent_pass.input"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pp-entries" className="text-foreground font-medium">
            Number of Entries <span className="text-destructive">*</span>
          </Label>
          <Input
            id="pp-entries"
            type="number"
            min={1}
            max={10}
            value={entries}
            onChange={(e) => setEntries(e.target.value)}
            className="bg-muted border-input"
            data-ocid="parent_pass.input"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pp-child" className="text-foreground font-medium">
            Child's Name (optional)
          </Label>
          <Input
            id="pp-child"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            placeholder="Participating child's name"
            className="bg-muted border-input"
            data-ocid="parent_pass.input"
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="pp-school" className="text-foreground font-medium">
            School Name (optional)
          </Label>
          <Input
            id="pp-school"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            placeholder="Child's school name"
            className="bg-muted border-input"
            data-ocid="parent_pass.input"
          />
        </div>
      </div>

      {passType && (
        <div className="bg-muted rounded-xl p-3 text-sm text-muted-foreground">
          Total:{" "}
          <span className="text-primary font-bold">
            ₹{passPrice * Number.parseInt(entries || "1")}
          </span>{" "}
          for {entries} {Number.parseInt(entries) === 1 ? "entry" : "entries"}
        </div>
      )}

      <Button
        type="submit"
        disabled={mutation.isPending || !passType}
        className="w-full bg-primary text-primary-foreground font-display font-bold text-base py-6 rounded-xl uppercase tracking-wide hover:bg-primary/90 hover:shadow-gold-sm transition-all"
        data-ocid="parent_pass.submit_button"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Booking...
          </>
        ) : (
          "Book Parent Pass →"
        )}
      </Button>
    </form>
  );
}

// ---- Main Registration Section ----
export default function Registration() {
  return (
    <section id="register" className="py-20 sm:py-28 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">Join The League</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-tight mb-4">
            Register Now
          </h2>
          <div className="flex items-center justify-center gap-2 text-amber-400 font-semibold text-sm">
            <span>⚡</span>
            <span>Limited Slots Available — Don't Miss Out!</span>
            <span>⚡</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-6 sm:p-8"
        >
          <Tabs defaultValue="student">
            <TabsList className="w-full grid grid-cols-2 bg-muted border border-border mb-8 h-auto rounded-xl p-1">
              <TabsTrigger
                value="student"
                className="rounded-lg py-3 font-display font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-ocid="register.tab"
              >
                🎓 Student (₹499)
              </TabsTrigger>
              <TabsTrigger
                value="parent"
                className="rounded-lg py-3 font-display font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-ocid="register.tab"
              >
                🎟️ Parent Pass
              </TabsTrigger>
            </TabsList>

            <TabsContent value="student">
              <StudentForm />
            </TabsContent>
            <TabsContent value="parent">
              <ParentPassForm />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
