sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("odataproject.controller.Form", {
      onInit() {
      },
      clickon: function () {
        var Id=this.byId("prodid").getValue() ;
        var name=this.byId("prodname").getValue() ;
        var price=this.byId("prodprice").getValue() ;
        var rating=parseFloat(this.byId("prodrating").getValue()) ;
        var desc=this.byId("proddesc").getValue() ;
        var date=this.byId("prodDis").getDateValue() ;
        var rel=this.byId("prodRel").getDateValue() ;
            var oPayload = {
                "ID": Id,
                "Name": name,
                "Description": desc,
                "ReleaseDate": rel,
                "DiscontinuedDate":date,
                "Rating":rating,
                "Price":price
            }
            var oModel = this.getOwnerComponent().getModel();
            oModel.create("/Products", oPayload,{
                success: function (oData) {
                    // that.getView().getModel("ProductModel").setData(oData);
                    console.log(oData);
                }.bind(this), error: function (err) {
                    console.log(err);
                }
            })
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView1");
        }
  });
});