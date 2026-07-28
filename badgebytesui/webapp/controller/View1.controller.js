sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("badgebytesui.controller.View1", {
        onInit() {
            		  var oModel = new JSONModel({
        contactData: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: ""
        }
    });

    this.getView().setModel(oModel, "contactModel");

    // Dynamically load EmailJS library
    if (!window.emailjs) {
        var script = document.createElement("script");
        script.src = sap.ui.require.toUrl("badgebytesui/libs/email.min.js");

        script.onload = function () {
            console.log("EmailJS Loaded Successfully");

            window.emailjs.init({
                publicKey: "-EpQkrSc8kCfQQEmv"
            });
        };

        script.onerror = function () {
            console.error("Failed to load EmailJS");
        };

        document.head.appendChild(script);
    } else {
        window.emailjs.init({
            publicKey: "-EpQkrSc8kCfQQEmv"
        });
    }
        var oDesktopMenu = this.byId("desktopMenu");
    var oMobileBtn = this.byId("mobileMenuBtn");

    function updateNavbar() {

        if (window.innerWidth <= 768) {

            oDesktopMenu.setVisible(false);
            oMobileBtn.setVisible(true);

        } else {

            oDesktopMenu.setVisible(true);
            oMobileBtn.setVisible(false);
        }
    }

    updateNavbar();

    window.addEventListener("resize", updateNavbar);
        },
         onBookConsultation: function () {
            MessageToast.show("Consultation request submitted!");
        },

        onViewServices: function () {
            MessageToast.show("Navigating to services...");
        },
        
		onLogoPress: function () {
    window.open("https://yourwebsite.com", "_blank");
},

onEmailPress: function () {
    window.location.href = "mailto:business@badgebytes.com";
},

onInstagramPress: function () {
    window.open("https://instagram.com", "_blank");
},

onLinkedInPress: function () {
    window.open("https://linkedin.com", "_blank");
},

onGithubPress: function () {
    window.open("https://github.com", "_blank");
},
onHomePress: function () {
    this.byId("homeSection").focus();
},
onServicesPress:function(){
    this.byId("servicesSection").focus();
},
onLocationPress:function(){
    this.byId("locationSection").focus();
},
onProductsPress:function(){
    this.byId("productsSection").focus();
},
onContactUsPress:function(){
    this.byId("contactUsSection").focus();
},
onAboutPress:function(){
    this.byId("aboutSection").focus();
},
onOpenMobileMenu: function (oEvent) {

    if (!this._oActionSheet) {

        this._oActionSheet = new sap.m.ActionSheet({

            buttons: [

                new sap.m.Button({
                    text: "Home",
                    press: this.onHomePress.bind(this)
                }),

                new sap.m.Button({
                    text: "Services",
                    press: this.onServicesPress.bind(this)
                }),

                new sap.m.Button({
                    text: "Location",
                    press: this.onLocationPress.bind(this)
                }),

                new sap.m.Button({
                    text: "Products",
                    press: this.onProductsPress.bind(this)
                }),

                new sap.m.Button({
                    text: "Contact Us",
                    press: this.onContactUsPress.bind(this)
                }),

                new sap.m.Button({
                    text: "About",
                    press: this.onAboutPress.bind(this)
                })

            ]
        });
    }

    this._oActionSheet.openBy(oEvent.getSource());
} ,
  onSendMessage: function () {

    var oData = this.getView()
        .getModel("contactModel")
        .getProperty("/contactData");

    if (!window.emailjs) {
        MessageToast.show("Email service not loaded");
        return;
    }

    window.emailjs.send(
        "service_nx9iart",
        "template_sqom4nb",
        {
		
            name: oData.name,
            email: oData.email,
            phone: oData.phone,
            subject: oData.subject,
            message: oData.message
        }
    )
    .then(() => {
        MessageToast.show("Message sent successfully!");
        this.getView().getModel("contactModel").setProperty("/contactData", {
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
		
    })
    .catch((error) => {
        console.log(error);
        MessageToast.show("Failed to send message");
    });
}
    });
});