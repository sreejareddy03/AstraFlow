
from predict import predict_task_delay

test_tasks = [
    {
        "Department": "IT",
        "Task_Type": "Development",
        "Priority": "High",
        "Workload": 5,
        "Complexity": 5,
        "Dependencies": 5,
        "Resource_Availability": 1,
        "Planned_Duration_Days": 10
    },
    {
        "Department": "HR",
        "Task_Type": "Documentation",
        "Priority": "Low",
        "Workload": 1,
        "Complexity": 1,
        "Dependencies": 0,
        "Resource_Availability": 5,
        "Planned_Duration_Days": 20
    },
    {
        "Department": "Finance",
        "Task_Type": "Approval",
        "Priority": "Medium",
        "Workload": 3,
        "Complexity": 3,
        "Dependencies": 2,
        "Resource_Availability": 3,
        "Planned_Duration_Days": 15
    }
]

for index, task in enumerate(test_tasks, start=1):

    print(f"\nTASK {index}")

    try:
        result = predict_task_delay(task)
        print(result)

    except ValueError as error:
        print("Validation error:", error)
