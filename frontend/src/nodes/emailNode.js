import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./baseNode";

export const EmailNode = ({ id, data }) => {
    const [currEmail, setCurrEmail] = useState(
        data?.email || ""
    );

    const [currSubject, setCurrSubject] = useState(
        data?.subject || ""
    );

    return (
        <BaseNode
            title="📧 Email"
            handles={[
                {
                    type: "target",
                    position: Position.Left,
                    id: `${id}-input`,
                    style: {
                        background: "#ef4444",
                    },
                },
                {
                    type: "source",
                    position: Position.Right,
                    id: `${id}-email`,
                    style: {
                        background: "#ef4444",
                    },
                },
            ]}
        >
            <div
                style={{
                    padding: "8px",
                    background: "#fef2f2",
                    borderRadius: "8px",
                    border: "1px solid #fecaca",
                    fontSize: "12px",
                    color: "#991b1b",
                    marginBottom: "10px",
                }}
            >
                Send email notifications from your workflow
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
                    Recipient

                    <input
                        value={currEmail}
                        onChange={(e) =>
                            setCurrEmail(e.target.value)
                        }
                        placeholder="john@example.com"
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
                    Subject

                    <input
                        value={currSubject}
                        onChange={(e) =>
                            setCurrSubject(e.target.value)
                        }
                        placeholder="Workflow completed"
                        style={{
                            padding: "8px 10px",
                            border: "1px solid #d1d5db",
                            borderRadius: "8px",
                            fontSize: "13px",
                            outline: "none",
                        }}
                    />
                </label>
            </div>
        </BaseNode>
    );
};