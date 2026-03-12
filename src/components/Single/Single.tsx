import "./Single.scss"
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type Props = {
    id: number;
    img?: string;
    title: string;
    info: object;
    chart: {
        dataKeys: {name: string; color: string}[],
        data: object[]
    },
    activities: {time: string; text: string}[]
}

const Single = (props: Props) => {
    return(
        <div className="single">
            <div className="view">
                <div className="info">
                    <div className="topInfo">
                        {props.img && <img src={props.img} alt="" />}
                        <h1>{props.title}</h1>
                        <button>Update</button>
                    </div>
                    <div className="details">
                        {Object.entries(props.info).map(item => (
                            <div className="item">
                                <div className="itemTitle">{item[0]}:</div>
                                <div className="itemValue">{item[1]}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <hr/>
                <div className="chart">
                    <ResponsiveContainer width={"99%"} height={"100%"}>
                        <LineChart
                            // style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                            width={500}
                            height={300}
                            responsive
                            data={props.chart.data}
                            margin={{
                                top: 5,
                                right: 30,
                                left: 20,
                                bottom: 5,
                            }}
                        >
                            <XAxis dataKey="name" />
                            <YAxis width="auto" />
                            <Tooltip />
                            <Legend />
                            {props.chart.dataKeys.map(dataKey => (
                                <Line
                                    type="monotone"
                                    dataKey={dataKey.name}
                                    color={dataKey.color}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="activities">
                <h2>Latest Activities</h2>
                <ul>
                    {props.activities.map(activity => (
                        <li key={activity.text}>
                            <div>
                                <p>{activity.text}</p>
                                <time>{activity.time}</time>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Single