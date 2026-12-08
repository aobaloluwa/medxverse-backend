export var WorkOrderPriority;
(function (WorkOrderPriority) {
    WorkOrderPriority["LOW"] = "LOW";
    WorkOrderPriority["MEDIUM"] = "MEDIUM";
    WorkOrderPriority["HIGH"] = "HIGH";
    WorkOrderPriority["URGENT"] = "URGENT";
})(WorkOrderPriority || (WorkOrderPriority = {}));
export var WorkOrderStatus;
(function (WorkOrderStatus) {
    WorkOrderStatus["OPEN"] = "OPEN";
    WorkOrderStatus["IN_PROGRESS"] = "IN_PROGRESS";
    WorkOrderStatus["COMPLETED"] = "COMPLETED";
    WorkOrderStatus["CANCELLED"] = "CANCELLED";
})(WorkOrderStatus || (WorkOrderStatus = {}));
export var LaundryStatus;
(function (LaundryStatus) {
    LaundryStatus["COLLECTED"] = "COLLECTED";
    LaundryStatus["WASHING"] = "WASHING";
    LaundryStatus["IRONED"] = "IRONED";
    LaundryStatus["DELIVERED"] = "DELIVERED";
})(LaundryStatus || (LaundryStatus = {}));
export var WasteCategory;
(function (WasteCategory) {
    WasteCategory["INFECTIOUS"] = "INFECTIOUS";
    WasteCategory["SHARPS"] = "SHARPS";
    WasteCategory["CHEMICAL"] = "CHEMICAL";
    WasteCategory["PHARMACEUTICAL"] = "PHARMACEUTICAL";
    WasteCategory["GENERAL"] = "GENERAL";
})(WasteCategory || (WasteCategory = {}));
export var FleetStatus;
(function (FleetStatus) {
    FleetStatus["AVAILABLE"] = "AVAILABLE";
    FleetStatus["ON_MISSION"] = "ON_MISSION";
    FleetStatus["SERVICE"] = "SERVICE";
    FleetStatus["RETIRED"] = "RETIRED";
})(FleetStatus || (FleetStatus = {}));
