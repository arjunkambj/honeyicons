import {
	AlertCircle,
	InfoCircle,
	ArrowUpCircle,
	ChatAdd,
	Chats,
	ChatQuestion,
	FolderGit,
	FileDiff,
	GitPullRequestDraft,
	GitPullRequestClosed,
	ShieldOff,
	ShieldQuestion,
	Plug,
	PlugOff,
	Cpu,
	HardDrive,
	Wrench,
	Flask,
	TextWrap,
	ListTree,
	ListAdd,
	Paintbrush,
	CalendarClock,
	Alia,
	AliaColor,
	Applovin,
	Faire,
	JudgeMe,
	JudgeMeColor,
	Perpetua,
	PerpetuaColor,
	Replo,
	Webflow,
	WebflowColor,
	Attentive,
	AttentiveColor,
	Gorgias,
	Intercom,
	Postscript,
	PostscriptColor,
	Mailchimp,
	MailchimpColor,
	MicrosoftClarity,
	MicrosoftClarityColor,
	Omnisend,
	Recharge,
	RechargeColor,
	Skio,
	SkioColor,
	Yotpo,
	YotpoColor,
	OneText,
	OneTextColor,
	StayAi,
	StayAiColor,
	Amazon,
	AmazonColor,
	BellOff,
	Bluesky,
	Bot,
	Card,
	Cart,
	ChartPie,
	ClaudeAiColor,
	Clock,
	Cloud,
	CloudDownload,
	CloudUpload,
	CloudRain,
	Download,
	EyeOff,
	FastForward,
	FileCheck,
	Film,
	FlipVertical,
	Folder,
	FolderCheck,
	FolderOpen,
	GeminiColor,
	Globe,
	GoogleAds,
	GoogleAdsColor,
	GoogleAnalytics,
	GoogleAnalyticsColor,
	GoogleColor,
	HermesAgent,
	Home,
	HomeAngle,
	InstagramColor,
	Heading1,
	Key,
	Klaviyo,
	Laptop,
	Login,
	Logout,
	MapPin,
	Meta,
	MetaColor,
	Receipt,
	Rocket,
	Shield,
	ShieldCheck,
	Shopify,
	ShopifyColor,
	SlackColor,
	Snowflake,
	Sparkles,
	Spinner,
	Star,
	Trophy,
	User,
	UserAdd,
	UserCheck,
	UserGroup,
	Upload,
	UserLock,
	VerifiedCheck,
	VolumeOff,
	Wallet,
	Webhook,
	Zed,
	ZedColor,
} from "@honeyicons/react";
import { Button } from "@honeyicons/ui/components/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { DocsPage } from "@/components/docs/docs-page";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageActions } from "@/components/page-header";

const sections = [
	{
		id: "version-0029",
		label: "0.0.29 · 23 icons for alerts, chat, git, files, and devices",
	},
	{ id: "version-0028", label: "0.0.28 · Six new icons and matching frames" },
	{
		id: "version-0027",
		label: "0.0.27 · Perpetua, Replo, Webflow, AppLovin, Judge.me, Alia, Faire",
	},
	{ id: "version-0026", label: "0.0.26 · Status, priority, and shapes" },
	{ id: "version-0025", label: "0.0.25 · Sidebar toggles" },
	{ id: "version-0024", label: "0.0.24 · Icons that match the set" },
	{ id: "version-0023", label: "0.0.23 · Lighter linear icons" },
	{ id: "version-0022", label: "0.0.22 · Small icons and catalog names" },
	{ id: "version-0021", label: "0.0.21 · Wider store" },
	{
		id: "version-0020",
		label: "0.0.20 · Gorgias, Attentive, Postscript, Intercom",
	},
	{
		id: "version-0019",
		label: "0.0.19 · Skio, Recharge, Yotpo, Mailchimp, Omnisend, Clarity",
	},
	{ id: "version-0018", label: "0.0.18 · One size, cleaner drawings" },
	{ id: "version-0017", label: "0.0.17 · Setup link fix" },
	{ id: "version-0016", label: "0.0.16 · Stay AI, OneText" },
	{ id: "version-0015", label: "0.0.15 · Amazon, smoother curves" },
	{ id: "version-0013", label: "0.0.13 · Shopify, Google Analytics, Klaviyo" },
	{ id: "version-0012", label: "0.0.12 · Meta, Google Ads, Zed" },
	{ id: "version-0011", label: "0.0.11 · Bold frames" },
	{ id: "version-0010", label: "0.0.10 · Consistency pass" },
	{ id: "version-009", label: "0.0.9 · Brand colors" },
	{ id: "version-008", label: "0.0.8 · Redrawn icons" },
	{ id: "version-007", label: "0.0.7 · Bold for every icon" },
	{ id: "version-006", label: "0.0.6 · Even overlaps" },
	{ id: "version-005", label: "0.0.5 · Named icons" },
	{ id: "september-12-title", label: "Five new icons" },
	{ id: "refinements", label: "Refinements" },
] as const;

const addedIcons = [
	{
		name: "Wallet",
		Icon: Wallet,
		description: "A wallet with cash tucked inside.",
	},
	{
		name: "Clock",
		Icon: Clock,
		description: "Time, schedules, and recent activity.",
	},
	{ name: "Key", Icon: Key, description: "Access, passwords, and security." },
	{
		name: "UserAdd",
		Icon: UserAdd,
		description: "Invite someone or create an account.",
	},
	{ name: "Card", Icon: Card, description: "Cards, billing, and payments." },
] as const;

const version0029Highlights = [
	{ name: "AlertCircle", Icon: AlertCircle },
	{ name: "InfoCircle", Icon: InfoCircle },
	{ name: "ArrowUpCircle", Icon: ArrowUpCircle },
	{ name: "ChatAdd", Icon: ChatAdd },
	{ name: "Chats", Icon: Chats },
	{ name: "ChatQuestion", Icon: ChatQuestion },
	{ name: "FolderGit", Icon: FolderGit },
	{ name: "FileDiff", Icon: FileDiff },
	{ name: "GitPullRequestDraft", Icon: GitPullRequestDraft },
	{ name: "GitPullRequestClosed", Icon: GitPullRequestClosed },
	{ name: "ShieldOff", Icon: ShieldOff },
	{ name: "ShieldQuestion", Icon: ShieldQuestion },
	{ name: "Plug", Icon: Plug },
	{ name: "PlugOff", Icon: PlugOff },
	{ name: "Cpu", Icon: Cpu },
	{ name: "HardDrive", Icon: HardDrive },
	{ name: "Wrench", Icon: Wrench },
	{ name: "Flask", Icon: Flask },
	{ name: "TextWrap", Icon: TextWrap },
	{ name: "ListTree", Icon: ListTree },
	{ name: "ListAdd", Icon: ListAdd },
	{ name: "Paintbrush", Icon: Paintbrush },
	{ name: "CalendarClock", Icon: CalendarClock },
] as const;

const version0028Highlights = [
	{ name: "FastForward", Icon: FastForward },
	{ name: "FlipVertical", Icon: FlipVertical },
	{ name: "Shield", Icon: Shield },
	{ name: "ShieldCheck", Icon: ShieldCheck },
	{ name: "FileCheck", Icon: FileCheck },
	{ name: "FolderCheck", Icon: FolderCheck },
] as const;

const version0027Highlights = [
	{ name: "Perpetua", Icon: Perpetua },
	{ name: "PerpetuaColor", Icon: PerpetuaColor },
	{ name: "Replo", Icon: Replo },
	{ name: "Webflow", Icon: Webflow },
	{ name: "WebflowColor", Icon: WebflowColor },
	{ name: "Applovin", Icon: Applovin },
	{ name: "JudgeMe", Icon: JudgeMe },
	{ name: "JudgeMeColor", Icon: JudgeMeColor },
	{ name: "Alia", Icon: Alia },
	{ name: "AliaColor", Icon: AliaColor },
	{ name: "Faire", Icon: Faire },
] as const;

const version0020Highlights = [
	{ name: "Gorgias", Icon: Gorgias },
	{ name: "Attentive", Icon: Attentive },
	{ name: "AttentiveColor", Icon: AttentiveColor },
	{ name: "Postscript", Icon: Postscript },
	{ name: "PostscriptColor", Icon: PostscriptColor },
	{ name: "Intercom", Icon: Intercom },
] as const;

const version0019Highlights = [
	{ name: "Skio", Icon: Skio },
	{ name: "SkioColor", Icon: SkioColor },
	{ name: "Recharge", Icon: Recharge },
	{ name: "RechargeColor", Icon: RechargeColor },
	{ name: "Yotpo", Icon: Yotpo },
	{ name: "YotpoColor", Icon: YotpoColor },
	{ name: "Mailchimp", Icon: Mailchimp },
	{ name: "MailchimpColor", Icon: MailchimpColor },
	{ name: "Omnisend", Icon: Omnisend },
	{ name: "MicrosoftClarity", Icon: MicrosoftClarity },
	{ name: "MicrosoftClarityColor", Icon: MicrosoftClarityColor },
] as const;

const version0018Highlights = [
	{ name: "Sparkles", Icon: Sparkles },
	{ name: "Rocket", Icon: Rocket },
	{ name: "Folder", Icon: Folder },
	{ name: "User", Icon: User },
	{ name: "Cart", Icon: Cart },
	{ name: "MapPin", Icon: MapPin },
	{ name: "Globe", Icon: Globe },
	{ name: "Spinner", Icon: Spinner },
] as const;

const version0016Highlights = [
	{ name: "StayAi", Icon: StayAi },
	{ name: "StayAiColor", Icon: StayAiColor },
	{ name: "OneText", Icon: OneText },
	{ name: "OneTextColor", Icon: OneTextColor },
] as const;

const version0015Highlights = [
	{ name: "Amazon", Icon: Amazon },
	{ name: "AmazonColor", Icon: AmazonColor },
	{ name: "Home", Icon: Home },
	{ name: "HomeAngle", Icon: HomeAngle },
] as const;

const version0013Highlights = [
	{ name: "Shopify", Icon: Shopify },
	{ name: "ShopifyColor", Icon: ShopifyColor },
	{ name: "GoogleAnalytics", Icon: GoogleAnalytics },
	{ name: "GoogleAnalyticsColor", Icon: GoogleAnalyticsColor },
	{ name: "Klaviyo", Icon: Klaviyo },
] as const;

const version0012Highlights = [
	{ name: "Meta", Icon: Meta },
	{ name: "MetaColor", Icon: MetaColor },
	{ name: "GoogleAds", Icon: GoogleAds },
	{ name: "GoogleAdsColor", Icon: GoogleAdsColor },
	{ name: "Zed", Icon: Zed },
	{ name: "ZedColor", Icon: ZedColor },
] as const;

const version0011Highlights = [
	{ name: "Login", Icon: Login },
	{ name: "Logout", Icon: Logout },
	{ name: "Download", Icon: Download },
	{ name: "Upload", Icon: Upload },
	{ name: "CloudDownload", Icon: CloudDownload },
	{ name: "CloudUpload", Icon: CloudUpload },
] as const;

const version0010Highlights = [
	{ name: "FolderOpen", Icon: FolderOpen, variant: "bold" },
	{ name: "BellOff", Icon: BellOff, variant: "linear" },
	{ name: "EyeOff", Icon: EyeOff, variant: "linear" },
	{ name: "Logout", Icon: Logout, variant: "linear" },
	{ name: "Cloud", Icon: Cloud, variant: "linear" },
	{ name: "Star", Icon: Star, variant: "linear" },
	{ name: "VerifiedCheck", Icon: VerifiedCheck, variant: "linear" },
	{ name: "VolumeOff", Icon: VolumeOff, variant: "linear" },
] as const;

const version009Highlights = [
	{ name: "GoogleColor", Icon: GoogleColor },
	{ name: "ClaudeAiColor", Icon: ClaudeAiColor },
	{ name: "GeminiColor", Icon: GeminiColor },
	{ name: "InstagramColor", Icon: InstagramColor },
	{ name: "SlackColor", Icon: SlackColor },
	{ name: "Bluesky", Icon: Bluesky },
	{ name: "HermesAgent", Icon: HermesAgent },
] as const;

const version008Highlights = [
	{ name: "FolderOpen", Icon: FolderOpen },
	{ name: "UserAdd", Icon: UserAdd },
	{ name: "UserCheck", Icon: UserCheck },
	{ name: "UserLock", Icon: UserLock },
	{ name: "UserGroup", Icon: UserGroup },
	{ name: "Wallet", Icon: Wallet },
] as const;

const version007Highlights = [
	{ name: "CloudRain", Icon: CloudRain },
	{ name: "Snowflake", Icon: Snowflake },
	{ name: "Bot", Icon: Bot },
	{ name: "ChartPie", Icon: ChartPie },
	{ name: "Receipt", Icon: Receipt },
	{ name: "Webhook", Icon: Webhook },
	{ name: "Laptop", Icon: Laptop },
	{ name: "Heading1", Icon: Heading1 },
	{ name: "Film", Icon: Film },
	{ name: "Trophy", Icon: Trophy },
] as const;

export const Route = createFileRoute("/changelog")({
	head: () => ({
		meta: [
			{ title: "Changelog · Honeyicons" },
			{
				name: "description",
				content: "New icons and fixes in each release of @honeyicons/react.",
			},
		],
	}),
	component: ChangelogPage,
});

function ChangelogPage() {
	return (
		<DocsShell>
			<DocsPage
				title="Changelog"
				description="New icons and fixes in each release of @honeyicons/react, newest first."
				toc={sections}
			>
				<section
					aria-labelledby="version-0029"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-12-23"
						className="text-label text-muted-foreground"
					>
						December 23, 2026
					</time>
					<h2
						id="version-0029"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.29 · 23 icons for alerts, chat, git, files, and devices
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0029Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							AlertCircle and InfoCircle join the status icons, and
							ArrowUpCircle joins the arrows.
						</li>
						<li>
							ChatAdd, ChatQuestion, and Chats use the same bubble as Chat.
						</li>
						<li>
							FolderGit and FileDiff join the files. GitPullRequestDraft and
							GitPullRequestClosed pair with GitPullRequest.
						</li>
						<li>
							ShieldOff, ShieldQuestion, Plug, PlugOff, Cpu, HardDrive, Wrench,
							and Flask cover security, devices, and tools.
						</li>
						<li>
							TextWrap, ListTree, ListAdd, and Paintbrush join the editor icons,
							and CalendarClock joins the calendars.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0028"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-12-15"
						className="text-label text-muted-foreground"
					>
						December 15, 2026
					</time>
					<h2
						id="version-0028"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.28 · Six new icons and matching frames
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0028Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							FastForward pairs with Rewind, and FlipVertical pairs with
							FlipHorizontal.
						</li>
						<li>
							Shield joins ShieldAdd. ShieldCheck, FileCheck, and FolderCheck
							add a check mark inside each shape.
						</li>
						<li>
							ArchiveCheck and ArchiveUp now share the lid and corners of
							Archive. OctagonX has the same rounded corners as Octagon.
						</li>
						<li>
							Share, Usb, and FolderLock no longer show dark spots where lines
							meet when you use a translucent color.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0027"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-30"
						className="text-label text-muted-foreground"
					>
						November 30, 2026
					</time>
					<h2
						id="version-0027"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.27 · Perpetua, Replo, Webflow, AppLovin, Judge.me, Alia, and
						Faire
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0027Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Perpetua joins as its looped P, with a color version in Perpetua
							purple.
						</li>
						<li>
							Webflow joins as its W, with a color version in Webflow blue.
						</li>
						<li>
							Judge.me joins as its tile with the check cut out, with a color
							version in Judge.me teal.
						</li>
						<li>
							Alia joins as its tile with the two-part mark cut out, with a
							color version in Alia navy and lime.
						</li>
						<li>
							Replo, AppLovin, and Faire join too. Their logos are one color, so
							they have no color versions.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0026"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-30"
						className="text-label text-muted-foreground"
					>
						November 30, 2026
					</time>
					<h2
						id="version-0026"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.26 · Status, priority, and shapes
					</h2>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Twelve status circles for task lists: StatusDraft, StatusBacklog,
							StatusTodo, StatusInProgress, StatusChecking, StatusDone,
							StatusCancelled, StatusSnoozed, StatusPaused, StatusReady,
							StatusBlocked, and StatusQuestion.
						</li>
						<li>
							In bold, the rings stay open so you can still tell how far along
							each one is. StatusDone turns into a solid circle with the check
							cut out.
						</li>
						<li>
							PriorityHigh, PriorityMedium, and PriorityLow show three rising
							bars, with the unused ones faint. PriorityNone is three short
							dashes, and PriorityUrgent is a square with an exclamation mark.
						</li>
						<li>
							Triangle, Hexagon, and Octagon outline shapes. Use bold for the
							filled shape.
						</li>
						<li>
							LayoutAlignLeft and LayoutAlignRight keep their wide frame, with
							softer corners that match the other layout icons.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0025"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-30"
						className="text-label text-muted-foreground"
					>
						November 30, 2026
					</time>
					<h2
						id="version-0025"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.25 · Sidebar toggles
					</h2>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							LayoutAlignLeft and LayoutAlignRight are redrawn as sidebar
							toggles: a wide rounded frame with a short bar near one edge.
						</li>
						<li>
							Both now show up when you search for sidebar, toggle, collapse, or
							expand.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0024"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-25"
						className="text-label text-muted-foreground"
					>
						November 25, 2026
					</time>
					<h2
						id="version-0024"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.24 · Icons that match the set
					</h2>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Target, Store, Rocket, Hourglass, Chat, Presentation, Book,
							FolderWithFiles, Lightning, Sparkles, Webhook, and UserSettings
							are redrawn in the same soft, rounded style as the rest of the
							set.
						</li>
						<li>
							Kanban is now two lists of cards, Hammer is a rounded mallet, and
							Bot is a chat bubble with a face.
						</li>
						<li>
							Bold versions of all fifteen are rebuilt from the new lines. Bold
							Store keeps one solid awning and an open door.
						</li>
						<li>
							Bot, Hammer, and Webhook are each one shape, so see-through colors
							stay even where parts meet.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0023"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-21"
						className="text-label text-muted-foreground"
					>
						November 21, 2026
					</time>
					<h2
						id="version-0023"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.23 · Lighter linear icons
					</h2>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Linear icons now use a 1.6-unit line on the 24-unit grid. Stroked
							bold icons keep their 1.8-unit weight.
						</li>
						<li>
							The ten folded-page icons now measure 17.6 × 21.6 at 24px.
							FileSpreadsheet has a simpler three-cell grid.
						</li>
						<li>
							Catalog guides show width × height and account for both filled
							shapes and strokes.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0022"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-19"
						className="text-label text-muted-foreground"
					>
						November 19, 2026
					</time>
					<h2
						id="version-0022"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.22 · Small icons and catalog names
					</h2>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							EyeOff is centered, PhoneOff keeps its handset whole at 16 px, and
							Repeat and RepeatOne share the same size.
						</li>
						<li>
							SpinnerDiagonal, SpinnerOrbit, and SpinnerWave each show a
							distinct static pattern when reduced motion is enabled.
						</li>
						<li>
							CartBag is now ShoppingBag, ArchiveAlt is ArchiveCheck, and
							MarketAnalysis is ChartCandlestick. The previous React imports,
							icon names, and catalog links still work.
						</li>
						<li>
							Nine icons changed categories. Repeat joins the playback controls
							in Media, and Send, PaperPlane, and HandWave appear in
							Communication.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0021"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-13"
						className="text-label text-muted-foreground"
					>
						November 13, 2026
					</time>
					<h2
						id="version-0021"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.21 · Wider store
					</h2>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Store is now as wide as the icons around it. It was narrower than
							its neighbours and looked small beside them in menus and sidebars.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0020"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-11"
						className="text-label text-muted-foreground"
					>
						November 11, 2026
					</time>
					<h2
						id="version-0020"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.20 · Gorgias, Attentive, Postscript, and Intercom
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0020Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Gorgias joins the brand icons as its two squares in a speech
							bubble. Its logo is one color, so it has no color version.
						</li>
						<li>
							Attentive joins as its disc with the A cut out, with a color
							version in Attentive yellow.
						</li>
						<li>
							Postscript joins as its speech bubble with two eyes, with a color
							version in Postscript purple.
						</li>
						<li>
							Intercom joins as its tile with the bars and smile cut out. Its
							logo is one color, so it has no color version.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0019"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-07"
						className="text-label text-muted-foreground"
					>
						November 7, 2026
					</time>
					<h2
						id="version-0019"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.19 · Skio, Recharge, Yotpo, Mailchimp, Omnisend, and Clarity
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0019Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Skio joins the brand icons as its tile with the name cut out, with
							a color version in Skio purple.
						</li>
						<li>
							Recharge joins as its disc with the R cut out, and Yotpo as its
							disc with the y cut out. Both have color versions in their blues.
						</li>
						<li>
							Mailchimp joins as Freddie, with a color version in Mailchimp
							yellow.
						</li>
						<li>
							Omnisend joins as its tile with the i cut out. Its logo is one
							color, so it has no color version.
						</li>
						<li>
							Microsoft Clarity joins as its triangle, with a color version in
							its three blues.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0018"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-06"
						className="text-label text-muted-foreground"
					>
						November 6, 2026
					</time>
					<h2
						id="version-0018"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.18 · One size, cleaner drawings
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0018Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Almost every icon now fills the same space and sits in the middle
							of it, so a home and a store look right side by side. About 200
							icons changed. Names stay the same, but some will look a little
							bigger or smaller in your layout.
						</li>
						<li>
							Sparkles, the rocket, and the folder family are redrawn with
							plainer shapes. So are the user family, share, cart, bag, map pin,
							globe, and hand wave.
						</li>
						<li>The spinner rings are a little thinner.</li>
						<li>
							Spacing inside many icons is evened out, so small details stay
							clear at small sizes.
						</li>
						<li>
							Bold icons no longer have tiny steps along their edges, and brand
							logos now stay inside the same edges as the other icons.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0017"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-06"
						className="text-label text-muted-foreground"
					>
						November 6, 2026
					</time>
					<h2
						id="version-0017"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.17 · Setup link fix
					</h2>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							The setup prompt in the package README now points to
							honeyicons.com. The old address no longer worked.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0016"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-04"
						className="text-label text-muted-foreground"
					>
						November 4, 2026
					</time>
					<h2
						id="version-0016"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.16 · Stay AI and OneText
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0016Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Stay AI joins the brand icons as its woven heart, with a color
							version in Stay AI magenta.
						</li>
						<li>
							OneText joins as its speech bubble with the 1 cut out, with a
							color version in OneText blue.
						</li>
						<li>
							You can now pass a name typed as IconName to Icon, for example
							from your own props or a list of menu items. Before, TypeScript
							rejected it.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0015"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-11-03"
						className="text-label text-muted-foreground"
					>
						November 3, 2026
					</time>
					<h2
						id="version-0015"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.15 · Amazon and smoother curves
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0015Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Amazon joins the brand icons, with a full-color version that
							paints the smile orange.
						</li>
						<li>
							Home and Home Angle lose a slight wave along their roof and side
							edges.
						</li>
						<li>
							Curves across the set are smoother at large sizes: small breaks
							where curves meet are closed and leftover tiny segments are gone.
							Icons look the same at 16 to 24 pixels.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0013"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-10-25"
						className="text-label text-muted-foreground"
					>
						October 25, 2026
					</time>
					<h2
						id="version-0013"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.13 · Shopify, Google Analytics, and Klaviyo
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0013Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Shopify, Google Analytics, and Klaviyo join the brand icons.
							Shopify and Google Analytics also come in full color.
						</li>
						<li>
							The one-color Shopify bag cuts out the S and leaves a thin gap
							between the side and the front. Klaviyo’s mark is one color, so it
							has no color version.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0012"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-28"
						className="text-label text-muted-foreground"
					>
						September 28, 2026
					</time>
					<h2
						id="version-0012"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.12 · Meta, Google Ads, and Zed
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0012Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Meta, Google Ads, and Zed join the brand icons, each with a
							full-color version.
						</li>
						<li>
							Linear Meta is the infinity ribbon drawn as a single line, and
							bold keeps the filled logo. The mono Google Ads keeps its front
							pieces whole and leaves a clear gap around the one behind.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0011"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-27"
						className="text-label text-muted-foreground"
					>
						September 27, 2026
					</time>
					<h2
						id="version-0011"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.11 · Filled frames in bold
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0011Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} variant="bold" aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Bold Login, Logout, Download, and Upload fill their door and tray
							and keep the arrow whole with a clear gap, like CloudDownload and
							CloudUpload. They were the same as linear before.
						</li>
						<li>
							Honeyicons is released under the MIT License, and the package now
							includes the license file.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-0010"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-27"
						className="text-label text-muted-foreground"
					>
						September 27, 2026
					</time>
					<h2
						id="version-0010"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.10 · Smoother shapes and cleaner slashes
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version0010Highlights.map(({ name, Icon, variant }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} variant={variant} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Bold FolderOpen cuts its gap along the flap line, so the back of
							the folder keeps its right side instead of ending in a point.
						</li>
						<li>
							BellOff, PhoneOff, WifiOff, and EyeOff leave 1.5 units clear on
							each side of the slash. StarOff, PinOff, and EditOff are now their
							base icons cut by the same slash.
						</li>
						<li>
							Logout mirrors Login, Cloud matches CloudDownload and CloudUpload,
							and VolumeOff places an X beside the VolumeHigh speaker.
						</li>
						<li>
							Star, Pin, and VerifiedCheck have straight edges and smooth
							corners, and the Battery bars have round ends.
						</li>
						<li>
							Icons that crossed the keylines now sit inside them. Parts that
							nearly touched are separated so they stay apart at 16px, and
							SunMoon and CursorClick keep two rays instead of three.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-009"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-27"
						className="text-label text-muted-foreground"
					>
						September 27, 2026
					</time>
					<h2
						id="version-009"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.9 · Brand icons in full color
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version009Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							37 brands with colored logos now also come in full color, such as
							GoogleColor and ClaudeAiColor. Each matches its plain icon’s size
							and position, so the two swap without shifting.
						</li>
						<li>
							Neutral parts that a brand flips on dark backgrounds, such as the
							TikTok note and the Kimi tile, follow the text color.
						</li>
						<li>New Bluesky and Hermes Agent brand icons.</li>
						<li>
							Icons with gradients or masks give each rendered copy its own ids,
							so repeated icons never share or blank out each other’s colors.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-008"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-24"
						className="text-label text-muted-foreground"
					>
						September 24, 2026
					</time>
					<h2
						id="version-008"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.8 · Redrawn FolderOpen, user, and Wallet icons
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version008Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							FolderOpen now has a tilted front flap that carries the folder
							dash, drawn on the same tab and corners as Folder.
						</li>
						<li>
							UserAdd, UserRemove, UserCheck, UserX, UserLock, and UserSettings
							place their symbol in the bottom-right corner of the bust, closer
							to the figure.
						</li>
						<li>
							UserGroup shows two people: the user figure in front and a smaller
							figure behind it.
						</li>
						<li>
							Wallet has an outlined flap above the body, and its bold corners
							are rounded.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-007"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-24"
						className="text-label text-muted-foreground"
					>
						September 24, 2026
					</time>
					<h2
						id="version-007"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.7 · Bold for every icon, 112 new icons, and a Weather category
					</h2>
					<ul className="mt-6 flex flex-wrap gap-2">
						{version007Highlights.map(({ name, Icon }) => (
							<li
								key={name}
								title={name}
								className="flex size-12 items-center justify-center surface rounded-xl"
							>
								<Icon size={24} aria-label={name} />
							</li>
						))}
					</ul>
					<ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Every icon now has a bold variant. Bold fills each shape and cuts
							its inner lines all the way through, so dividers, folds, and lids
							read as separate pieces.
						</li>
						<li>
							Every brand logo ships in both linear and bold. Solid marks use
							the same drawing in each.
						</li>
						<li>
							108 icons fill gaps across editor, media, files, devices, actions,
							and the other categories, including headings, playback controls,
							file types, git, charts, and commerce.
						</li>
						<li>
							A new Weather category adds CloudRain, Droplet, Snowflake, and
							Wind.
						</li>
						<li>
							Off, remove, lock, and search variants such as PinOff, WifiOff,
							FolderLock, and UserSettings reuse the geometry of their base
							icons.
						</li>
						<li>
							54 existing icons are rebuilt at the standard 1.8-unit weight.
							Crop, Like, Dislike, and Key are redrawn.
						</li>
						<li>
							The user icons have a deeper bust with round shoulders and a flat
							base, and UserGroup’s side figures are open arcs.
						</li>
						<li>
							Icons align to the 1.2 and 22.8 keylines and to the pixel grid at
							16, 20, and 24 pixels.
						</li>
						<li>
							ExternalLink, ClipboardCheck, Camera, Sad, Sparkles, and List no
							longer draw their filled parts with an extra stroke. Barcode, Usb,
							Gamepad, Captions, Card, FileCode, Globe, and PhoneOff are tidied.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-006"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-23"
						className="text-label text-muted-foreground"
					>
						September 23, 2026
					</time>
					<h2
						id="version-006"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.6 · Even rendering with translucent colors
					</h2>
					<ul className="mt-3 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Overlapping parts in 78 icons are merged, so icons drawn in a
							translucent color no longer show darker seams where lines cross.
						</li>
						<li>
							The back card of ArchiveAlt now ends where it meets the front
							card.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="version-005"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-23"
						className="text-label text-muted-foreground"
					>
						September 23, 2026
					</time>
					<h2
						id="version-005"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						0.0.5 · Named icons and agent setup
					</h2>
					<ul className="mt-3 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Render icons by name with the typed Icon component. Named
							component imports remain available for smaller bundles.
						</li>
						<li>
							The package includes icons.json with names, exports, categories,
							variants, and search tags for all 324 icons, plus an installable
							agent skill in the repository.
						</li>
						<li>
							Catalog search, category, and style filters are saved in the URL.
							Search shortcuts and alignment guides make browsing easier.
						</li>
						<li>
							Breaking changes: deprecated aliases, duotone, and secondary color
							props are removed. Unsupported variants throw. Custom SVG nodes
							now use createIcon instead of Icon.
						</li>
						<li>
							Shapes are grouped under Objects &amp; Shapes; spinners are under
							Status.
						</li>
					</ul>
				</section>
				<section
					aria-labelledby="september-12-title"
					className="border-t border-border pt-8"
				>
					<time
						dateTime="2026-09-12"
						className="text-label text-muted-foreground"
					>
						September 12, 2026
					</time>
					<h2
						id="september-12-title"
						className="mt-2 scroll-mt-32 font-semibold text-heading lg:scroll-mt-24"
					>
						Five new icons
					</h2>
					<p className="mt-3 text-body text-muted-foreground">
						Wallet, Clock, Key, UserAdd, and Card join the linear collection.
						Built for everyday actions, accounts, and payments.
					</p>
					<ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
						{addedIcons.map(({ name, Icon, description }) => (
							<li key={name} className="flex flex-col gap-3">
								<div className="flex h-24 items-center justify-center gap-8 surface rounded-2xl">
									{[16, 24].map((size) => (
										<figure
											key={size}
											className="flex min-w-8 flex-col items-center gap-2"
										>
											<Icon size={size} />
											<figcaption className="font-mono text-caption text-muted-foreground">
												{size}px
											</figcaption>
										</figure>
									))}
								</div>
								<div>
									<h3 className="font-mono text-label">{name}</h3>
									<p className="mt-1 text-label text-muted-foreground">
										{description}
									</p>
								</div>
							</li>
						))}
					</ul>
					<h3
						id="refinements"
						className="mt-8 scroll-mt-32 font-medium text-body lg:scroll-mt-24"
					>
						Refinements
					</h3>
					<ul className="mt-3 flex list-disc flex-col gap-2 pl-6 text-body text-muted-foreground">
						<li>
							Wallet now uses the money-wallet design, with cash visible above
							the opening.
						</li>
						<li>
							All five icons use currentColor and the standard 24-unit grid,
							reviewed at 16px and 24px in light and dark themes.
						</li>
					</ul>
					<PageActions>
						<Button nativeButton={false} render={<Link to="/icons" />}>
							Browse icons
						</Button>
					</PageActions>
				</section>
			</DocsPage>
		</DocsShell>
	);
}
