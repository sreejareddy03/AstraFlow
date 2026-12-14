
from predict import predict_task_delay

task = {
    "Department": "IT",
    "Task_Type": "Development",
    "Priority": "High",
    "Workload": 4,
    "Complexity": 4,
    "Dependencies": 3,
    "Resource_Availability": 2,
    "Planned_Duration_Days": 10
}

result = predict_task_delay(task)

print("\nASTRAFLOW ML SERVICE RESULT")

print(result)
