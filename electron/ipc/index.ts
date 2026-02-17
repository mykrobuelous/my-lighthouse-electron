import { registerDayHandler } from "./registerDayHandler";
import { registerQuestHandlers } from "./registerQuestHandlers";
import { registerStatHandlers } from "./registerStatHandlers";
import { registerTestHandlers } from "./registerTestHandler";

export const registerIPCHandlers = () => {
	registerQuestHandlers();
	registerStatHandlers();
	registerDayHandler();
	registerTestHandlers();
};
