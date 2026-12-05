import { invitationData } from "@/models/invitation.data";
import { buildInvitationViewModel } from "@/viewmodels/invitation.viewmodel";
import { InvitationView } from "@/views/InvitationView";

export default function Page() {
  const vm = buildInvitationViewModel(invitationData);
  return <InvitationView vm={vm} />;
}
