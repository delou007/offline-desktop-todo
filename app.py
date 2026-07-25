import json
import time
import webview
from sys import platform
import os

class Api():
  def __init__(self):
    # Opening and reading the .json file
    with open("todos.json", "r", encoding="utf-8") as f:
      self.todos = json.load(f)

  def get_tasks(self):
    return self.todos

  def generate_timestamp_id(self):
    timestamp = int(time.time())
    return timestamp

  def generate_timestamp(self):
    generated_time = time.strftime("%d/%m - %H:%M")
    return generated_time

  def add_task(self, user_new_task, user_priority="Low", is_daily=False, is_completed=False, completed_at=None):
    new_todo = {}

    new_todo["id"] = self.generate_timestamp_id()
    new_todo["task_name"] = user_new_task
    new_todo["priority"] = user_priority
    new_todo["is_daily"] = is_daily
    new_todo["is_completed"] = is_completed
    new_todo["completed_at"] = completed_at

    self.todos.append(new_todo)

    with open("todos.json", "w", encoding="utf-8") as f:
      json.dump(self.todos, f, indent=4, ensure_ascii=False)

    return self.todos

  def delete_task(self, task_id):
    self.todos = [todo for todo in self.todos if todo["id"] != task_id]

    # Opening and writing new list to .json file
    with open("todos.json", "w", encoding="utf-8") as f:
      json.dump(self.todos, f, indent=4, ensure_ascii=False)

    return self.todos

  def switch_daily(self, task_id):
    for todo in self.todos:
      if todo["id"] == task_id:
        todo["is_daily"] = not todo["is_daily"]

        break

    # Opening and writing new list to .json file
    with open("todos.json", "w", encoding="utf-8") as f:
      json.dump(self.todos, f, indent=4, ensure_ascii=False)

    return self.todos

  def mark_completed(self, task_id):
    for todo in self.todos:
      if todo["id"] == task_id:

        todo["is_completed"] = not todo["is_completed"]

        if todo["is_completed"]:
          todo["completed_at"] = self.generate_timestamp()
        else:
          todo["completed_at"] = None
        break

    # Opening and writing new list to .json file
    with open("todos.json", "w", encoding="utf-8") as f:
      json.dump(self.todos, f, indent=4, ensure_ascii=False)

    return self.todos

def create_window():
  webview.create_window('Tasks', 'index.html', js_api=Api())
  webview.start()

if platform == "linux":
  os.environ["QTWEBENGINE_CHROMIUM_FLAGS"] = "--disable-gpu"
  create_window()

else:
  create_window()

# webview.start(debug=True)
