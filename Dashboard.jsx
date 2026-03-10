import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Users, Briefcase, Building, ShieldCheck } from 'lucide-react';
import './Dashboard.css';

const stats = [
    { label: 'Asegurados', value: 47106, icon: <ShieldCheck size={40} /> },
    { label: 'Asesores', value: 435, icon: <Users size={40} /> },
    { label: 'Compañías', value: 72, icon: <Building size={40} /> },
    { label: 'Staff', value: 91, icon: <Briefcase size={40} /> }
];

export default function Dashboard() {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    return (
        <section className="dashboard-section" ref={ref}>
            <div className="container">
                <div className="dashboard-grid glass-panel electric-border">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="dashboard-item">
                            <div className="dashboard-icon text-electric">
                                {stat.icon}
                            </div>
                            <div className="dashboard-number text-gradient">
                                {inView ? (
                                    <CountUp
                                        start={0}
                                        end={stat.value}
                                        duration={2.5}
                                        separator="."
                                        useEasing={true}
                                    />
                                ) : '0'}
                            </div>
                            <div className="dashboard-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
