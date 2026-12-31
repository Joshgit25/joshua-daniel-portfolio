import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class ResumePreviewService {
  readonly isPreviewOpen = signal(false);

  openPreview(): void {
    this.isPreviewOpen.set(true);
  }

  closePreview(): void {
    this.isPreviewOpen.set(false);
  }
}