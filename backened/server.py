from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import uuid  # To generate unique employee ID
from bson import ObjectId
from flask import request, jsonify

app = Flask(__name__)
CORS(app)

client = MongoClient("mongodb://localhost:27017/")
db = client["employee_db"]

@app.route('/add-employee', methods=['POST'])
def add_employee():
    data = request.get_json()
    
    try:
       
        employee_id = str(uuid.uuid4())

       
        data["factEmployee"]["employee_id"] = employee_id
        data["dimPersonalInfo"]["employee_id"] = employee_id
        data["dimIdentityProofs"]["employee_id"] = employee_id
        data["dimJobDetails"]["employee_id"] = employee_id
        data["dimEducationalDetails"]["employee_id"] = employee_id
        data["dimPreviousEmployment"]["employee_id"] = employee_id
        data["dimBankDetails"]["employee_id"] = employee_id
        data["dimDocuments"]["employee_id"] = employee_id

        db.fact_employee.insert_one(data["factEmployee"])
        db.dim_personal_info.insert_one(data["dimPersonalInfo"])
        db.dim_identity_proofs.insert_one(data["dimIdentityProofs"])
        db.dim_job_details.insert_one(data["dimJobDetails"])
        db.dim_educational_details.insert_one(data["dimEducationalDetails"])
        db.dim_previous_employment.insert_one(data["dimPreviousEmployment"])
        db.dim_bank_details.insert_one(data["dimBankDetails"])
        db.dim_documents.insert_one(data["dimDocuments"])

        return jsonify({"message": "Employee added in star schema format", "employee_id": employee_id}), 201

    except Exception as e:
        print("Error inserting employee:", str(e))
        return jsonify({"error": str(e)}), 500
    
@app.route('/get-all-employees', methods=['GET'])
def get_all_employees():
    try:
        employees = []
        fact_employees = list(db.fact_employee.find({}, {'_id': 0}))
        
        for emp in fact_employees:
            emp_id = emp.get("employee_id")
            employee = {
                "id": emp_id,
                "factEmployee": emp,
                "personalInfo": db.dim_personal_info.find_one({"employee_id": emp_id}, {"_id": 0}),
                "identityProofs": db.dim_identity_proofs.find_one({"employee_id": emp_id}, {"_id": 0}),
                "jobDetails": db.dim_job_details.find_one({"employee_id": emp_id}, {"_id": 0}),
                "educationalDetails": db.dim_educational_details.find_one({"employee_id": emp_id}, {"_id": 0}),
                "previousEmployment": db.dim_previous_employment.find_one({"employee_id": emp_id}, {"_id": 0}),
                "bankDetails": db.dim_bank_details.find_one({"employee_id": emp_id}, {"_id": 0}),
                "documents": db.dim_documents.find_one({"employee_id": emp_id}, {"_id": 0,"employee_id":0,"employeeId":0,"digitalIdentity":0}),
                "status": emp.get("status", "Active")  
            }
            employees.append(employee)

        return jsonify(employees), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.route('/delete-employee/<id>', methods=['DELETE'])
def delete_employee(id):
    try:
        print(f"Deleting employee with ID: {id}")

        db.fact_employee.delete_many({"employee_id": id}) 
        db.dim_personal_info.delete_many({"employee_id": id})
        db.dim_identity_proofs.delete_many({"employee_id": id})
        db.dim_job_details.delete_many({"employee_id": id})
        db.dim_educational_details.delete_many({"employee_id": id})
        db.dim_previous_employment.delete_many({"employee_id": id})
        db.dim_bank_details.delete_many({"employee_id": id})
        db.dim_documents.delete_many({"employeeId": id})

        return jsonify({"message": "Employee permanently deleted"}), 200

    except Exception as e:
        print(f"Error during delete: {e}")
        return jsonify({"error": str(e)}), 500


@app.route("/update-employee/<id>", methods=["PUT"])
def update_employee(id):
    try:
        updated_data = request.get_json()
        if not updated_data or "dimPersonalInfo" not in updated_data:
            return jsonify({"error": "No personal info data provided"}), 400

        personal_info = updated_data["dimPersonalInfo"]
        personal_info.pop("_id", None) 

        result = db.dim_personal_info.update_one(
            {"employee_id": id},
            {"$set": personal_info}
        )

        if result.modified_count > 0:
            return jsonify({"message": " Personal info updated successfully"}), 200
        else:
            return jsonify({"message": "No changes made or employee not found"}), 200

    except Exception as e:
        print("Error updating personal info:", str(e))
        return jsonify({"error": str(e)}), 500





if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0" , port=5000)

