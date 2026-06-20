# from fastapi import FastAPI, Form

# app = FastAPI()

# @app.get('/')
# def read_root():
#     return {'Ping': 'Pong'}

# @app.get('/pipelines/parse')
# def parse_pipeline(pipeline: str = Form(...)):
#     return {'status': 'parsed'}

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"Ping": "Pong"}


def has_cycle(node, graph, visited, visiting):

    visiting.add(node)

    for neighbor in graph[node]:

        if neighbor in visiting:
            return True

        if neighbor not in visited:
            if has_cycle(neighbor, graph, visited, visiting):
                return True

    visiting.remove(node)
    visited.add(node)

    return False





@app.post("/pipelines/parse")
def parse_pipeline(pipeline: dict):

    nodes = pipeline.get("nodes", [])
    edges = pipeline.get("edges", [])

    num_nodes = len(nodes)
    num_edges = len(edges)

    graph = {}

    for node in nodes:
        graph[node["id"]] = []

    for edge in edges:
        source = edge["source"]
        target = edge["target"]

        graph[source].append(target)

    print(graph)

    visited = set()
    is_dag = True

    for node in graph:

        if node not in visited:

            if has_cycle(node, graph, visited, set()):
                is_dag = False
                break

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }