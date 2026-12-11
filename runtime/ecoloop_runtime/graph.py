from collections import defaultdict, deque

def strongly_connected_components(nodes, edges):
    graph={n:[] for n in nodes}
    for e in edges: graph[e["from"]].append(e["to"])
    index=0; stack=[]; on_stack=set(); idx={}; low={}; result=[]
    def visit(v):
        nonlocal index
        idx[v]=low[v]=index; index+=1; stack.append(v); on_stack.add(v)
        for w in graph[v]:
            if w not in idx: visit(w); low[v]=min(low[v],low[w])
            elif w in on_stack: low[v]=min(low[v],idx[w])
        if low[v]==idx[v]:
            comp=[]
            while True:
                w=stack.pop(); on_stack.remove(w); comp.append(w)
                if w==v: break
            result.append(comp)
    for v in graph:
        if v not in idx: visit(v)
    return result

def execution_plan(workflow):
    nodes=workflow["nodes"]
    edges=workflow["edges"]
    ids=set(nodes)
    for e in edges:
        if e["from"] not in ids or e["to"] not in ids:
            raise ValueError(f"Edge references unknown node: {e}")
    sccs=[sorted(c) for c in strongly_connected_components(sorted(ids),edges)]
    cyclic=[c for c in sccs if len(c)>1 or any(e["from"]==c[0] and e["to"]==c[0] for e in edges)]
    comp_of={n:i for i,c in enumerate(sccs) for n in c}
    dag={i:set() for i in range(len(sccs))}; indeg={i:0 for i in dag}
    for e in edges:
        a,b=comp_of[e["from"]],comp_of[e["to"]]
        if a!=b and b not in dag[a]: dag[a].add(b); indeg[b]+=1
    q=deque(i for i,d in indeg.items() if d==0); order=[]
    while q:
        i=q.popleft(); order.append(sccs[i])
        for j in sorted(dag[i]):
            indeg[j]-=1
            if indeg[j]==0:q.append(j)
    if len(order)!=len(sccs): raise ValueError("SCC condensation graph unexpectedly cyclic")
    return {"ordered_components":order,"feedback_components":cyclic,"is_acyclic":not cyclic}
