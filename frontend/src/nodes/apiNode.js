import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./baseNode";

export const ApiNode = ({ id, data }) => {
    const [currApi, setCurrApi] = useState(
        data?.inputApi || id.replace("customApi-", "api_")
    );

    const [currApiType, setCurrApiType] = useState(
        data?.ApiType || "GET"
    );

    return (
        <BaseNode
            title="🔗 API"
            handles={[
                {
                    type: "target",
                    position: Position.Left,
                    id: `${id}-api`,
                    style: {
                        background: "#06b6d4",
                    },
                },
                {
                    type: "source",
                    position: Position.Right,
                    id: `${id}-response`,
                    style: {
                        background: "#06b6d4",
                    },
                },
            ]}
        >
            <div
                style={{
                    padding: "8px",
                    background: "#ecfeff",
                    borderRadius: "8px",
                    border: "1px solid #a5f3fc",
                    fontSize: "12px",
                    color: "#155e75",
                    marginBottom: "10px",
                }}
            >
                Connect external services and APIs
            </div>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                }}
            >
                <label
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px",
                        fontSize: "13px",
                        fontWeight: "500",
                    }}
                >
                    Endpoint

                    <input
                        value={currApi}
                        onChange={(e) => setCurrApi(e.target.value)}
                        placeholder="/users or api.example.com"
                        style={{
                            padding: "8px 10px",
                            border: "1px solid #d1d5db",
                            borderRadius: "8px",
                            fontSize: "13px",
                            outline: "none",
                        }}
                    />
                </label>

                <label
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px",
                        fontSize: "13px",
                        fontWeight: "500",
                    }}
                >
                    Method

                    <select
                        value={currApiType}
                        onChange={(e) =>
                            setCurrApiType(e.target.value)
                        }
                        style={{
                            padding: "8px 10px",
                            border: "1px solid #d1d5db",
                            borderRadius: "8px",
                            background: "white",
                            fontSize: "13px",
                            cursor: "pointer",
                        }}
                    >
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="DELETE">DELETE</option>
                    </select>
                </label>
            </div>
        </BaseNode>
    );
};