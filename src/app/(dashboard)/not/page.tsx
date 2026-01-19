import GlobalHeader from "@/components/dashboard/globalHeader";
import NotesHeader from "@/components/dashboard/notes/NotesHeader";

export default function Notes() {
	console.log("Notes page rendered");
	return (
		<div>
			<GlobalHeader>
				<NotesHeader />
			</GlobalHeader>
		</div>
	);
}
