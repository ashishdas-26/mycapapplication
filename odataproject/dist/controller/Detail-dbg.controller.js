sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("odataproject.controller.Detail", {
      onInit() {
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.getRoute("RouteView2").attachPatternMatched(this.onObjectMatched, this);

      },
      onObjectMatched : function(oEvent){
        var sArguments = oEvent.getParameter("arguments");
        var sPath= window.decodeURIComponent(sArguments.sPath);
        this.byId("empform").bindElement({
	 			path: sPath,
	 	 	});


    //    var oArgs = oEvent.getParameters().arguments.sPath;
    //    var simpleFormDetails= this.byId("empform");
    //    simpleFormDetails.bindElement({path:oArgs});

       
        },
      // clickon: function () {
      //   var Id=this.byId("prodid").getValue() ;
      //   var name=this.byId("prodname").getValue() ;
      //   var price=parseFloat(this.byId("prodprice").getValue()) ;
      //   var rating=parseFloat(this.byId("prodrating").getValue()) ;
      //   var desc=this.byId("proddesc").getValue() ;
      //   var date=this.byId("prodDis").getValue() ;
      //   var rel=this.byId("prodRel").getValue() ;
      //       var oPayload = {
      //           "ID": Id,
      //           "Name": name,
      //           "Description": desc,
      //           "ReleaseDate": rel,
      //           "DiscontinuedDate":date,
      //           "Rating":rating,
      //           "Price":price
      //       }
      //       var oModel = this.getOwnerComponent().getModel();
      //       oModel.create("/Products", oPayload,{
      //           success: function (oData) {
      //               // that.getView().getModel("ProductModel").setData(oData);
      //               console.log(oData);
      //           }.bind(this), error: function (err) {
      //               console.log(err);
      //           }
      //       })
      //       const oRouter = this.getOwnerComponent().getRouter();
      //       oRouter.navTo("RouteView1");
      //   }
  });
});