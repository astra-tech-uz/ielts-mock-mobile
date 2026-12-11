import { Button } from "@/shared/ui";
import { useDownloadCertificate } from "../model/use-certificates";

/** Opens the share sheet with an issued certificate's PDF. */
export function CertificateButton({ registrationId }: { registrationId: string }) {
  const download = useDownloadCertificate();
  return (
    <Button className="min-h-11" loading={download.isPending} onClick={() => download.mutate(registrationId)}>
      Get certificate
    </Button>
  );
}
