export var ConnectionStatus;
(function (ConnectionStatus) {
    ConnectionStatus["UP"] = "UP";
    ConnectionStatus["DOWN"] = "DOWN";
    ConnectionStatus["MAINTENANCE"] = "MAINTENANCE";
})(ConnectionStatus || (ConnectionStatus = {}));
export var MessageDirection;
(function (MessageDirection) {
    MessageDirection["INBOUND"] = "INBOUND";
    MessageDirection["OUTBOUND"] = "OUTBOUND";
})(MessageDirection || (MessageDirection = {}));
export var MessageStatus;
(function (MessageStatus) {
    MessageStatus["PENDING"] = "PENDING";
    MessageStatus["PROCESSED"] = "PROCESSED";
    MessageStatus["FAILED"] = "FAILED";
    MessageStatus["RETRYING"] = "RETRYING";
})(MessageStatus || (MessageStatus = {}));
