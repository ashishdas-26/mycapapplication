sap.ui.define([], () => {
	"use strict";

	return {
		ratings: function (value) {
    if (value) {
        return parseFloat(value).toFixed(3);
    }
    return value;
}
	};
});