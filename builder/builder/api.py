


import frappe
from frappe import _

@frappe.whitelist()
def get_doctype_fields(doctype):
    """
    Fetch fields of the specified doctype along with their options.
    :param doctype: Name of the doctype to fetch fields from.
    :return: List of field details.
    """
    try:
        # Get the doctype metadata
        meta = frappe.get_meta(doctype)

        # Extract field details
        fields = []
        for field in meta.fields:
            field_data = {
                "fieldname": field.fieldname,
                "label": field.label,
                "fieldtype": field.fieldtype,
                "in_list_view": field.in_list_view,
                "in_standard_filter": field.in_standard_filter,
                "reqd": field.reqd,
                "options": field.options if field.options else "",
                "default": field.default if field.default else "",
                "hidden": field.hidden,
                "read_only": field.read_only,
                "depends_on": field.depends_on if field.depends_on else "",
            }
            fields.append(field_data)

        return {"doctype": doctype, "fields": fields}

    except Exception as e:
        frappe.throw(_("Error fetching fields: {0}").format(str(e)))






@frappe.whitelist()
def get_list(doctype, filters=None, fields="*", limit_page_length=1000, limit_start=0):
    """Fetch a list of documents from any Doctype."""
    filters = frappe.parse_json(filters) if filters else {}

    docs = frappe.get_all(
        doctype, 
        fields=fields.split(",") if fields != "*" else ["*"], 
        filters=filters,
        limit_page_length=int(limit_page_length), 
        limit_start=int(limit_start)
    )
    return docs

@frappe.whitelist()
def get_doc(doctype, name):
    """Fetch a specific document by name (ID)."""
    doc = frappe.get_doc(doctype, name)
    return doc.as_dict()

@frappe.whitelist()
def create_doc(doctype, data):
    """Create a new document in any Doctype."""
    data = frappe.parse_json(data)
    doc = frappe.get_doc({"doctype": doctype, **data})
    doc.insert()
    frappe.db.commit()
    return {"message": "Document created", "name": doc.name}

@frappe.whitelist()
def update_doc(doctype, name, data):
    """Update an existing document."""
    data = frappe.parse_json(data)
    doc = frappe.get_doc(doctype, name)
    
    for key, value in data.items():
        setattr(doc, key, value)

    doc.save()
    frappe.db.commit()
    return {"message": "Document updated", "name": doc.name}

@frappe.whitelist()
def delete_doc(doctype, name):
    """Delete a document from any Doctype."""
    frappe.delete_doc(doctype, name, force=True)
    frappe.db.commit()
    return {"message": f"{doctype} {name} deleted"}


@frappe.whitelist()
def get_count(doctype, filters=None):
    """Fetch the total count of documents in any Doctype."""
    filters = frappe.parse_json(filters) if filters else {}

    count = frappe.db.count(doctype, filters)
    return {"count": count}


@frappe.whitelist()
def search_doctypes(query):
    """Search Doctypes based on the query provided."""
    # Fetch all doctypes that start with the search query (case insensitive)
    doctypes = frappe.get_all("DocType", filters={"name": ["like", f"{query}%"]}, fields=["name"])
    
    # Return the result as a list of doctype names
    return {"message": [doctype.name for doctype in doctypes]}

import frappe
from frappe.desk.search import search_widget

@frappe.whitelist()
def search_doctype(query):
    """
    Search for doctypes based on the query string
    Returns a list of doctypes that match the search criteria
    """
    doctypes = frappe.get_all(
        "DocType",
        filters={
            "name": ("like", f"{query}%"),
            "istable": 0,
            "issingle": 0,
            "module": "taywaan"  # Replace with your module name or remove to search all
        },
        fields=["name", "module"],
        limit=10
    )
    
    return [
        {
            "name": d.name,
            "label": frappe.get_meta(d.name).title or d.name
        }
        for d in doctypes
    ]


from frappe.utils.file_manager import save_file

@frappe.whitelist(allow_guest=True)
def guest_upload_file(filename, filedata):
    """
    Guest-safe public file upload
    """
    return save_file(
        filename=filename,
        content=filedata,
        dt=None,
        dn=None,
        is_private=0
    )
import frappe

@frappe.whitelist(allow_guest=True)
def submit_career_application():
    # 🚨 REQUIRED for Guest multipart POST
    frappe.flags.ignore_csrf = True

    data = frappe.form_dict
    files = frappe.request.files

    doc_data = {
        "doctype": "Career Applicant",
        "career": data.get("career"),
        "applicant_name": data.get("applicant_name"),
        "email": data.get("email"),
        "phone": data.get("phone"),
        "gender": data.get("gender"),
        "address": data.get("address"),
        "remarks": data.get("remarks"),
    }

    for field in ["resume", "cover_letter", "certificate", "id_card"]:
        if field in files:
            file = files[field]

            uploaded = frappe.get_doc({
                "doctype": "File",
                "file_name": file.filename,
                "content": file.stream.read(),
                "attached_to_doctype": "Career Applicant",
                "attached_to_field": field,
                "is_private": 1,
            })

            uploaded.insert(ignore_permissions=True)
            doc_data[field] = uploaded.file_url

    doc = frappe.get_doc(doc_data)
    doc.insert(ignore_permissions=True)
    frappe.db.commit()

    return {
        "message": "Application submitted successfully",
        "name": doc.name
    }

# custom_app/custom_app/api.py
import frappe
from frappe import _
from frappe.utils.file_manager import save_file

@frappe.whitelist(allow_guest=True)
def upload_career_file():
    """Special endpoint for career application file uploads"""
    try:
        file = frappe.request.files.get('file')
        if not file:
            frappe.throw(_("No file uploaded"))
        
        # Save file with limited permissions
        filedata = file.stream.read()
        filename = file.filename
        
        # Create file doc
        file_doc = save_file(
            filename,
            filedata,
            'Career Applicant',
            None,  # Will be linked later when career applicant is created
            folder='Home/Career Applications',
            is_private=0,
            df=None
        )
        
        return {
            'file_url': file_doc.file_url,
            'file_name': file_doc.file_name
        }
        
    except Exception as e:
        frappe.log_error(f"Career file upload failed: {str(e)}")
        frappe.throw(_("File upload failed. Please try again."))