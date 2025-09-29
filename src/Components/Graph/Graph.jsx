import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const Graph = ({scorePromise}) => {
    const scoreDataRes = use(scorePromise)
    
    const scoreData = scoreDataRes.data

    //data proccessing

    const scoreChartData = scoreData.map(studentData =>{
        const student = {
            id: studentData.id,
            name: studentData.name,
            physics: studentData.scores.Physics,
            chemistry: studentData.scores.Chemistry,
            math: studentData.scores.Math,
            biology: studentData.scores.Biology,
            english: studentData.scores.English
        }

        const avg = (student.physics + student.chemistry + student.math + student.biology + student.english) / 5
        student.avg = avg
        return student
    })
    console.log(scoreChartData)

    return (
        <div>
            <BarChart width={1200} height={400} data={scoreChartData}>

                <XAxis dataKey='name'>
                   <YAxis></YAxis> 
                   <Bar dataKey='avg' fill='cyan'></Bar>
                   <Bar dataKey='physics' fill='blue'></Bar>
                   <Bar dataKey='chemistry' fill='black'></Bar>
                   <Bar dataKey='math' fill='yellow'></Bar>
                   <Bar dataKey='biology' fill='red'></Bar>
                   <Bar dataKey='english' fill='orange'></Bar>
                </XAxis>
            </BarChart>
        </div>
    );
};

export default Graph;