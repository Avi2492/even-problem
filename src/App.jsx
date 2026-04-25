import { useState } from "react";

const MEMBERS = [
	{ id: "self", label: "Self/Primary", genderToggle: true },
	{ id: "spouse", label: "Spouse", genderToggle: false },
];

const PLANS = [
	{
		id: "plus",
		name: "Plus",
		tag: "BEST SELLER",
		badge: "plus",
		subtitle: "Contains IPD & OPD Insurance",
		dark: true,

		ipd: true,
	},
	{
		id: "essential",
		name: "Essential",
		badge: "essential",
		subtitle: "Contains IPD Insurance",
		dark: false,

		ipd: true,
	},
	{
		id: "lite",
		name: "Lite",
		badge: "lite",
		subtitle: "Contains OPD Insurance",
		dark: false,

		ipd: false,
	},
	{
		id: "care",
		name: "Care",
		badge: "care",
		subtitle: "",
		dark: false,

		ipd: false,
	},
];

function BadgeLabel({ badge }) {
	const styles = {
		plus: "bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-bold",
		essential:
			"bg-yellow-400 text-gray-900 px-2 py-0.5 rounded text-xs font-bold",
		lite: "bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-bold",
		care: "bg-gray-800 text-white px-2 py-0.5 rounded text-xs font-bold",
	};
	return (
		<span className={styles[badge]}>
			{badge.charAt(0).toUpperCase() + badge.slice(1)}
		</span>
	);
}

function MemberCard({
	member,
	checked,
	age,
	gender,
	onToggle,
	onAgeChange,
	onGenderChange,
	error,
	shaking,
}) {
	return (
		<div className="flex items-start gap-2">
			<button
				onClick={() => onToggle(member.id)}
				className={`mt-3 w-5 h-5 rounded flex items-center justify-center border-2 flex-shrink-0 transition-colors ${
					checked ? "bg-blue-600 border-blue-600" : "bg-white border-gray-300"
				}`}>
				{checked && (
					<svg
						className="w-3 h-3 text-white"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={3}>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M5 13l4 4L19 7"
						/>
					</svg>
				)}
			</button>

			<div
				className={`flex-1 border-2 rounded-xl p-3 transition-all ${
					checked ? "border-blue-500 bg-white" : "border-gray-200 bg-white"
				} ${shaking ? "animate-shake" : ""}`}
				style={shaking ? { animation: "shake 0.4s ease" } : {}}>
				<div className="flex items-center justify-between">
					<span className="font-semibold text-gray-800 text-sm">
						{member.label}
					</span>
					<div className="flex items-center gap-1">
						<span className="text-gray-500 text-sm">Age</span>
						<input
							type="number"
							min="0"
							max="99"
							value={age}
							onChange={(e) => onAgeChange(member.id, e.target.value)}
							disabled={!checked}
							className={`w-12 border rounded px-1 py-0.5 text-sm text-center font-semibold outline-none focus:ring-2 focus:ring-blue-400 ${
								error ? "border-red-400 bg-red-50" : "border-gray-300"
							} disabled:bg-gray-100 disabled:text-gray-400`}
							placeholder="—"
						/>
					</div>
				</div>

				{member.genderToggle && checked && (
					<div className="flex gap-2 mt-2">
						<button
							onClick={() => onGenderChange("male")}
							className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
								gender === "male" ?
									"bg-blue-600 text-white"
								:	"bg-white border border-gray-300 text-gray-600"
							}`}>
							Male
						</button>
						<button
							onClick={() => onGenderChange("female")}
							className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
								gender === "female" ?
									"bg-blue-600 text-white"
								:	"bg-white border border-gray-300 text-gray-600"
							}`}>
							Female
						</button>
					</div>
				)}

				{error && (
					<p className="mt-1.5 text-xs text-red-500 font-medium animate-fadeIn">
						⚠ {error}
					</p>
				)}
			</div>
		</div>
	);
}

function PlanCard({ plan, selected, onSelect, disabled, forcedOnly }) {
	return (
		<div
			onClick={() => !disabled && onSelect(plan.id)}
			className={`relative rounded-2xl border-2 overflow-hidden transition-all
        ${disabled ? "opacity-40 cursor-not-allowed grayscale" : "cursor-pointer hover:-translate-y-1 hover:shadow-lg"}
        ${
					selected && !disabled ?
						plan.dark ?
							"border-blue-400 bg-gray-900"
						:	"border-blue-500 bg-white"
					: plan.dark ? "border-gray-700 bg-gray-900"
					: "border-gray-200 bg-white"
				}`}>
			{forcedOnly && (
				<div className="absolute top-0 left-0 right-0 bg-green-500 text-white text-xs text-center py-1 font-semibold z-10">
					Available for your age
				</div>
			)}

			<div className={`p-4 ${forcedOnly ? "pt-8" : ""}`}>
				{plan.tag && (
					<div className="bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded w-fit mb-2">
						{plan.tag}
					</div>
				)}
				<div className="flex items-center gap-1 mb-1">
					<span
						className={`text-xs font-medium ${plan.dark ? "text-gray-400" : "text-gray-500"}`}>
						even
					</span>
					<BadgeLabel badge={plan.badge} />
				</div>
				{plan.subtitle && (
					<p
						className={`text-xs mb-3 ${plan.dark ? "text-gray-400" : "text-gray-500"}`}>
						{plan.subtitle}
					</p>
				)}
			</div>
		</div>
	);
}

export default function App() {
	const [page, setPage] = useState("members");
	const [members, setMembers] = useState({
		self: { checked: true, age: "", gender: "male" },
		spouse: { checked: false, age: "", gender: null },
	});
	const [errors, setErrors] = useState({});
	const [shaking, setShaking] = useState({});
	const [selectedPlan, setSelectedPlan] = useState("plus");

	// True if ANY checked member has age > 65
	const hasAbove65 = Object.entries(members).some(
		([, m]) => m.checked && parseInt(m.age) > 65,
	);

	const checkedCount = Object.values(members).filter((m) => m.checked).length;
	const allCheckedHaveAge = Object.values(members).every(
		(m) => !m.checked || (m.age !== "" && parseInt(m.age) > 0),
	);

	const canContinue = checkedCount > 0 && allCheckedHaveAge;

	const triggerShake = (id) => {
		setShaking((prev) => ({ ...prev, [id]: true }));
		setTimeout(() => setShaking((prev) => ({ ...prev, [id]: false })), 500);
	};

	const handleToggle = (id) => {
		setMembers((prev) => ({
			...prev,
			[id]: { ...prev[id], checked: !prev[id].checked },
		}));
		if (errors[id]) setErrors((prev) => ({ ...prev, [id]: null }));
	};

	const handleAgeChange = (id, val) => {
		const num = parseInt(val);
		setMembers((prev) => ({ ...prev, [id]: { ...prev[id], age: val } }));
		if (val !== "" && num > 65) {
			setErrors((prev) => ({
				...prev,
				[id]: "Age above 65 — only Even Care plan is available",
			}));
			triggerShake(id);
		} else {
			setErrors((prev) => ({ ...prev, [id]: null }));
		}
	};

	const handleGenderChange = (val) => {
		setMembers((prev) => ({ ...prev, self: { ...prev.self, gender: val } }));
	};

	const handleContinue = () => {
		if (hasAbove65) setSelectedPlan("care");
		setPage("plans");
	};

	return (
		<div className="min-h-screen bg-white font-sans">
			{/* Keyframes injected via style tag */}
			<style>{`
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.4s ease; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease forwards; }
      `}</style>

			{/* ── PAGE 1: Member Selection ── */}
			{page === "members" && (
				<div className="max-w-5xl mx-auto px-6 py-8">
					<h1 className="text-2xl font-bold text-gray-900 mb-6">
						Select Even health Plan
					</h1>

					<div className="bg-gray-50 rounded-2xl p-6">
						<div className="grid grid-cols-2 gap-4">
							{MEMBERS.map((member) => (
								<MemberCard
									key={member.id}
									member={member}
									checked={members[member.id].checked}
									age={members[member.id].age}
									gender={members[member.id].gender}
									onToggle={handleToggle}
									onAgeChange={handleAgeChange}
									onGenderChange={handleGenderChange}
									error={members[member.id].checked ? errors[member.id] : null}
									shaking={shaking[member.id]}
								/>
							))}
						</div>
					</div>

					{/* Global age warning banner */}
					{/* {hasAbove65 && (
						<div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-3 animate-fadeIn">
							<div>
								<p className="text-amber-800 font-semibold text-sm">
									Age Eligibility Notice
								</p>
								<p className="text-amber-700 text-sm mt-0.5">
									One or more members are above 65 years. They will only be
									eligible for the <strong>Even Care</strong> plan. You can
									still continue — Care plan will be pre-selected.
								</p>
							</div>
						</div>
					)} */}

					{/* Pro tip + Continue */}
					<div className="mt-6 rounded-2xl px-5 py-4 flex items-center justify-center">
						<button
							onClick={handleContinue}
							disabled={!canContinue}
							className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-8 py-2.5 rounded-full text-sm transition-colors">
							Continue
						</button>
					</div>
				</div>
			)}

			{/* ── PAGE 2: Plan Selection ── */}
			{page === "plans" && (
				<div className="max-w-5xl mx-auto px-6 py-8">
					<div className="flex items-center gap-3 mb-1">
						<button
							onClick={() => setPage("members")}
							className="text-gray-500 hover:text-gray-800 transition-colors">
							<svg
								className="w-5 h-5"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth={2}>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M15 19l-7-7 7-7"
								/>
							</svg>
						</button>
						<h1 className="text-2xl font-bold text-gray-900">
							Choose plan for selected members
						</h1>
					</div>
					<p className="text-gray-500 text-sm mb-6 ml-8">
						You can change plan for each member in the next step.
					</p>

					{/* Age restriction info banner */}
					{hasAbove65 && (
						<div className="mb-5 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 flex items-start gap-3 animate-fadeIn">
							<span className="text-blue-500 text-lg mt-0.5">ℹ</span>
							<p className="text-blue-800 text-sm">
								Since one or more members are <strong>above 65 years</strong>,
								only the <strong>Even Care</strong> plan is available. Other
								plans are disabled for your selection.
							</p>
						</div>
					)}

					<div className="grid grid-cols-4 gap-4">
						{PLANS.map((plan) => (
							<PlanCard
								key={plan.id}
								plan={plan}
								selected={selectedPlan === plan.id}
								onSelect={setSelectedPlan}
								disabled={hasAbove65 && plan.id !== "care"}
								forcedOnly={hasAbove65 && plan.id === "care"}
							/>
						))}
					</div>

					{/* Pricing footer */}
					<div className="mt-6 rounded-2xl px-5 py-4 flex items-center justify-center">
						<button
							className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-2.5 rounded-full transition-colors"
							disabled={!canContinue}>
							Next
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
