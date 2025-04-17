import * as AttributeUtils from "@strapi/types/dist/modules/documents/params/attributes";
import * as UID from "@strapi/types/dist/uid";
import { Event, Params } from "@strapi/database/dist/lifecycles";

type LifecycleEvent<T extends UID.Schema> = Omit<Event, "result" | "params"> & {
    result?: AttributeUtils.GetValues<T>;
    params: Omit<Params, "data"> & {
        data: Omit<
            AttributeUtils.GetValues<T>,
            "id" | "documentId" | "localizations" | "locale"
        >;
    };
};