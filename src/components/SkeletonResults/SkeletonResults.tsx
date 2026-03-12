import React from 'react';
import { Cover, Line, Lines, Row, Wrapper } from './styles';

const SKELETON_COUNT = 4;

export const SkeletonResults: React.FC = () => (
    <Wrapper>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <Row key={i}>
                <Cover style={{ animationDelay: `${i * 0.08}s` }} />
                <Lines>
                    <Line $width="80%" $delay={i * 0.08} />
                    <Line $width="55%" $delay={i * 0.08 + 0.04} />
                    <Line $width="35%" $delay={i * 0.08 + 0.08} />
                </Lines>
            </Row>
        ))}
    </Wrapper>
);
