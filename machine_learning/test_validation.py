
from predict import predict_task_delay

invalid_task = {
    "Department": "IT",
    "Task_Type": "Development",
    "Priority": "High",
    "Workload": 10,
    "Complexity": 4,
    "Dependencies": 3,
    "Resource_Availability": 2,
    "Planned_Duration_Days": 10
}

try:
    result = predict_task_delay(invalid_task)
    print(result)

except ValueError as error:
    print("Input validation working!")
    print(error)
