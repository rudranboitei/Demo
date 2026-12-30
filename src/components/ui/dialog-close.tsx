import { Dialog } from "@base-ui/react/dialog";
import { Button } from "./button";

export function DialogCloseButton({ className }: { className: string }) {
  return (
    <Dialog.Close render={<Button variant="close" className={className} aria-label="Close" />}>✕</Dialog.Close>
  );
}
