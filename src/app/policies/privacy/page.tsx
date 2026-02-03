import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { policyTemplates } from "@/content/policies";

export const metadata = { title: "นโยบายความเป็นส่วนตัว" };

export default function PrivacyPolicyPage() {
  const p = policyTemplates.privacy;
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
