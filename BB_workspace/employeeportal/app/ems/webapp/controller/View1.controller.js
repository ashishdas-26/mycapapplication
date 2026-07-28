
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("com.bb.ems.controller.View1", {
        onInit() {

                  // Pie Chart
    this.getView().setModel(
        new sap.ui.model.json.JSONModel({
            items: [
                { Status: "Active", Count: 110 },
                { Status: "Inactive", Count: 15 }
            ]
        }),
        "pie"
    );

    // Bar Chart
    this.getView().setModel(
        new sap.ui.model.json.JSONModel({
            items: [
                { Department: "HR", Count: 15 },
                { Department: "IT", Count: 50 },
                { Department: "Finance", Count: 20 },
                { Department: "Admin", Count: 40 }
            ]
        }),
        "dept"
    );
         

        },


        onCollapseExpandPress: function () {

    var oSideNav = this.byId("sideNavigation");
    var bExpanded = oSideNav.getExpanded();

    // Toggle Side Navigation
    oSideNav.setExpanded(!bExpanded);

    // KPI Tiles Container
    var oKpiFlexBox = this.byId("kpiFlexBox");

    // Charts
    
    var oPiePanel = this.byId("piePanel");
    var oBarPanel = this.byId("barPanel");

    if (bExpanded) {

        // Side Nav Collapsed
        oKpiFlexBox.setJustifyContent("SpaceBetween");

        oPiePanel.setWidth("49%");
        oBarPanel.setWidth("49%");

    } else {

        // Side Nav Expanded
        oKpiFlexBox.setJustifyContent("Start");

        oPiePanel.setWidth("49%");
        oBarPanel.setWidth("49%");
    }
},

onNewEmployeeSelect: function () {

    var oRouter = this.getOwnerComponent().getRouter();
    oRouter.navTo("newEmployee");
},
onEmployeeDetailsSelect: function () {
     this.getOwnerComponent()
        .getRouter()
        .navTo("employeeDetails");
        
},
onEmployeeListSelect:function(){
    this.getOwnerComponent()
        .getRouter()
        .navTo("employeeList");
},
onHolidayListSelect: function () {

    this.getOwnerComponent()
        .getRouter()
        .navTo("holidayList");

},
onApplyLeaveSelect: function () {
    
    this.getOwnerComponent()
        .getRouter()
        .navTo("applyLeave");
    },
onApprovalsSelect:function(){
    const oRouter = this.getOwnerComponent().getRouter();
    oRouter.navTo("approvals");
},
onMyLeaveRequestsSelect: function () {
    this.getOwnerComponent()
        .getRouter()
        .navTo("myLeaveRequests");
},
onTaskTrackerSelect: function () {
    this.getOwnerComponent()
        .getRouter()
        .navTo("myTasks");
},
        onLogout: function () {

            var oRouter = this.getOwnerComponent().getRouter();

            MessageBox.confirm(
                "Are you sure you want to logout?",
                {
                    title: "Logout",
                    actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                    emphasizedAction: MessageBox.Action.YES,

                    onClose: function (sAction) {

                        if (sAction === MessageBox.Action.YES) {

                            // Clear all session data
                            sessionStorage.removeItem("loggedIn");
                            sessionStorage.removeItem("username");
                            sessionStorage.removeItem("fullName");
                            sessionStorage.removeItem("role");

                            // Or simply:
                            // sessionStorage.clear();

                            // Navigate to Login page
                            oRouter.navTo("Login", {}, true);

                        }

                    }
                }
            );

        }
 });
});