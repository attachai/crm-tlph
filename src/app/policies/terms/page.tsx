import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { policyTemplates } from "@/content/policies";

export const metadata = { title: "กฎและเงื่อนไขการใช้งาน" };

export default function TermsPage() {
  const p = policyTemplates.terms;
  return (
    <>
      <PageHeader title={p.title} />
      <Container className="py-10">
        <div className="space-y-3 text-sm text-slate-600">
          {p.body.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
      </Container>
    </>
  );
}
