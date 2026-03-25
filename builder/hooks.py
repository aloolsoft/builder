app_name = "builder"
app_title = "Builder"
app_publisher = "Alool Technologies"
app_description = "react app builder"
app_email = "aloolsoft@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "builder",
# 		"logo": "/assets/builder/logo.png",
# 		"title": "Builder",
# 		"route": "/builder",
# 		"has_permission": "builder.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/builder/css/builder.css"
# app_include_js = "/assets/builder/js/builder.js"

# include js, css files in header of web template
# web_include_css = "/assets/builder/css/builder.css"
# web_include_js = "/assets/builder/js/builder.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "builder/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "builder/public/icons.svg"

# Home Pages
# ----------
whitelisted_methods = [
    "builder.builder.api.guest_upload_file"
]

doc_events = {
    "User": {
        "before_save": "builder.api.signup.assign_portal_user_role"
    }
}

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# automatically load and sync documents of this doctype from downstream apps
# importable_doctypes = [doctype_1]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "builder.utils.jinja_methods",
# 	"filters": "builder.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "builder.install.before_install"
# after_install = "builder.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "builder.uninstall.before_uninstall"
# after_uninstall = "builder.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "builder.utils.before_app_install"
# after_app_install = "builder.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "builder.utils.before_app_uninstall"
# after_app_uninstall = "builder.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "builder.notifications.get_notification_config"
# fixtures = [
#     "Work Panel",
    
#     {
#         "dt": "Site Block",
#         "filters": []
           
#     },
# ]
  
# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"builder.tasks.all"
# 	],
# 	"daily": [
# 		"builder.tasks.daily"
# 	],
# 	"hourly": [
# 		"builder.tasks.hourly"
# 	],
# 	"weekly": [
# 		"builder.tasks.weekly"
# 	],
# 	"monthly": [
# 		"builder.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "builder.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "builder.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "builder.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["builder.utils.before_request"]
# after_request = ["builder.utils.after_request"]

# Job Events
# ----------
# before_job = ["builder.utils.before_job"]
# after_job = ["builder.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"builder.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }
home_page = "web"

website_redirects = [
    # {"source": "/", "target": "web/home"},
    {"source": "/index", "target": "/"},
    # {"source": "/web", "target": "/home"},
    {"source": "/contact", "target": "/web/contact"},
    {"source": "/career", "target": "/web/career"},
    {"source": "/careers", "target": "/web/career"},
    # {"source": "/projects", "target": "/web/projects"},
    # {"source": "/services", "target": "/web/services"},
    {"source": "/about", "target": "/web/about"},
    {"source": "/blog", "target": "/web/blog"},
    # {"source": "/news", "target": "/web/news"},
    # {"source": "/faq", "target": "/web/faq"},
    # {"source": "/jobs", "target": "/web/careers"},
    # {"source": "/jobs", "target": "/web/jobs"},
    # {"source": "/terms", "target": "/web/terms"},
    # {"source": "/privacy", "target": "/web/privacy"},
    # {"source": "/cookie-policy", "target": "/web/cookie-policy"},
    # {"source": "/sitemap", "target": "/web/sitemap"},
    # {"source": "/terms-and-conditions", "target": "/web/terms-and-conditions"},
    # {"source": "/404", "target": "/notfound"},
   
    
]

# ebsite_route_rules = [{'from_route': '/web/<path:app_path>', 'to_route': 'web'},]
website_route_rules = [{'from_route': '/web/<path:app_path>', 'to_route': 'web'},]