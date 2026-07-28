sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {

    "use strict";

    return Controller.extend("com.bb.ems.controller.Login", {

        onLogin: async function () {

    var username =
        this.byId("username").getValue();

    var password =
        this.byId("password").getValue();

    var oModel =
        this.getOwnerComponent().getModel();

    var result = await oModel.bindContext(

        "/login(...)"

    );

    result.setParameter("username", username);
    result.setParameter("password", password);

    await result.execute();

    var response =
        result.getBoundContext().getObject();

    if (response.success) {

        sessionStorage.setItem(

            "token",

            response.token

        );

        this.getOwnerComponent()

            .getRouter()

            .navTo("RouteView1");

    } else {

        sap.m.MessageToast.show(

            "Invalid Username or Password"

        );

    }

}

    });

});