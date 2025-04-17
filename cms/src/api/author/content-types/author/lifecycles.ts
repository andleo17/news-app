import { LifecycleEvent } from "../../../../../types/generated/lifecycles";

type AuthorEvent = LifecycleEvent<"api::author.author">;

export default {
  beforeCreate(event: AuthorEvent) {
event.params.data.fullName = `${event.params.data.lastnames}, ${event.params.data.names}`;
  }
}