export class UpdateRevisionProposalStatusDto {
  status!: "pending" | "approved" | "rejected" | "applied" | "overridden";
}
