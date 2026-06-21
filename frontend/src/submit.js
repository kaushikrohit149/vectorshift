import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
    const [result, setResult] =
        useState(null);

    const nodes = useStore(
        (s) => s.nodes
    );

    const edges = useStore(
        (s) => s.edges
    );

    const handleSubmit = async () => {
        try {

            const response = await fetch(
                'http://localhost:8000/pipelines/parse',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        nodes,
                        edges,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error('Request failed');
            }

            const data = await response.json();

            alert(
                `Nodes: ${data.num_nodes}
    Edges: ${data.num_edges}
    Is DAG: ${data.is_dag ? "Yes ✅" : "No ❌"}`
            );

            setResult(data);

        } catch (error) {

            console.error(error);

            alert(
                'Failed to analyze pipeline.'
            );
        }
    };

    return (
        <div
            style={{
                width: '200px',
                background: '#fff',
                borderLeft:
                    '1px solid #e5e7eb',
                padding: '24px',
            }}
        >
            <h3>PIPELINE SUMMARY</h3>

            <div
                style={{
                    display: 'flex',
                    justifyContent:
                        'space-between',
                    marginTop: '25px',
                }}
            >
                <span>Nodes</span>
                <strong>
                    {nodes.length}
                </strong>
            </div>

            <div
                style={{
                    display: 'flex',
                    justifyContent:
                        'space-between',
                    marginTop: '15px',
                }}
            >
                <span>Edges</span>
                <strong>
                    {edges.length}
                </strong>
            </div>

            <hr
                style={{
                    margin:
                        '25px 0',
                }}
            />

            {result && (
                <>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent:
                                'space-between',
                        }}
                    >
                        <span>
                            DAG Status
                        </span>

                        <strong>
                            {result.is_dag
                                ? 'Yes ✅'
                                : 'No ❌'}
                        </strong>
                    </div>

                    {/* <div
                        style={{
                            marginTop: '25px',
                            background:
                                '#EEFDF3',
                            borderRadius:
                                '16px',
                            padding: '20px',
                            textAlign:
                                'center',
                        }}
                    >
                        🌿

                        <h4>
                            Great job!
                        </h4>

                        <p>
                            Your pipeline is a
                            Directed Acyclic
                            Graph.
                        </p>
                    </div> */}
                </>
            )}

            <button
                onClick={handleSubmit}
                style={{
                    width: '100%',
                    marginTop: '25px',
                    background:
                        '#34D399',
                    color: 'white',
                    border: 'none',
                    borderRadius:
                        '12px',
                    padding: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                }}
            >
                Submit
            </button>
        </div>
    );
};