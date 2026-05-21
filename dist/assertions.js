"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertModPermission = assertModPermission;
exports.assertGameItemDefinition = assertGameItemDefinition;
exports.assertGameAchievementDefinition = assertGameAchievementDefinition;
exports.assertInterfaceLocaleDefinition = assertInterfaceLocaleDefinition;
exports.assertUserSettingOverride = assertUserSettingOverride;
const contracts_1 = require("./contracts");
function assertModPermission(value) {
    if (!(0, contracts_1.isModPermission)(value)) {
        throw new TypeError(`Unsupported Mod API permission: ${String(value)}`);
    }
}
function assertGameItemDefinition(value) {
    if (!(0, contracts_1.isModGameItemDefinition)(value)) {
        throw new TypeError('Invalid Typing Trainer game item definition.');
    }
}
function assertGameAchievementDefinition(value) {
    if (!(0, contracts_1.isModGameAchievementDefinition)(value)) {
        throw new TypeError('Invalid Typing Trainer game achievement definition.');
    }
}
function assertInterfaceLocaleDefinition(value) {
    if (!(0, contracts_1.isModInterfaceLocaleDefinition)(value)) {
        throw new TypeError('Invalid Typing Trainer interface locale definition.');
    }
}
function assertUserSettingOverride(key, value) {
    if (!(0, contracts_1.isModUserSettingKey)(key) || !(0, contracts_1.isModUserSettingValue)(key, value)) {
        throw new TypeError(`Invalid Typing Trainer setting override: ${String(key)}`);
    }
}
//# sourceMappingURL=assertions.js.map