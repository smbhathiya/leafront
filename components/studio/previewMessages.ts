import { BusinessData } from "../../lib/templates/types";

/** Sent by the preview frame once it is listening for data. */
export const PREVIEW_READY = "launchcraft:preview-ready";
/** Sent by the Studio whenever the template or its data changes. */
export const PREVIEW_UPDATE = "launchcraft:preview-update";

export interface PreviewUpdateMessage {
  type: typeof PREVIEW_UPDATE;
  templateId: string;
  data: BusinessData;
}
