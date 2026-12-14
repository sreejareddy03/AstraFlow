
import pandas as pd
import matplotlib.pyplot as plt

# Load dataset
df = pd.read_csv(
    "machine_learning/dataset/astraflow_indian_workflow_15000.csv"
)

# Basic information
print("FIRST FIVE RECORDS")
print(df.head())

print("\nDATASET SHAPE")
print(df.shape)

print("\nDATASET INFORMATION")
df.info()

# Missing values
print("\nMISSING VALUES")
print(df.isnull().sum())

# Duplicate records
print("\nDUPLICATE RECORDS")
print(df.duplicated().sum())

# Target distribution
print("\nDELAY DISTRIBUTION")
print(df["Delay_Flag"].value_counts())

print("\nDELAY PERCENTAGE")
print(
    df["Delay_Flag"].value_counts(normalize=True) * 100
)

# Category distributions
print("\nTASK TYPE DISTRIBUTION")
print(df["Task_Type"].value_counts())

print("\nDEPARTMENT DISTRIBUTION")
print(df["Department"].value_counts())

print("\nPRIORITY DISTRIBUTION")
print(df["Priority"].value_counts())

# Numerical summary
print("\nNUMERICAL SUMMARY")
print(df.describe())

# Delay distribution chart
df["Delay_Flag"].value_counts().sort_index().plot(
    kind="bar",
    title="Task Delay Distribution",
    xlabel="Delay Flag (0 = No, 1 = Yes)",
    ylabel="Number of Tasks"
)

plt.tight_layout()
plt.show()
