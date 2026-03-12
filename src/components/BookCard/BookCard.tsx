import React, { useState } from 'react';
import type { OpenLibraryDoc } from '../../types';
import { Author, Card, CoverImage, CoverWrapper, Info, Meta, NoCover, Title, AmazonLink } from './styles';

function getCoverUrl(coverId: number): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-S.jpg`;
}

function getAmazonSearchUrl(title: string, author?: string): string {
    const query = author ? `${title} ${author}` : title;
    return `https://www.amazon.co.uk/s?k=${encodeURIComponent(query)}&i=stripbooks`;
}

interface BookCardProps {
    book: OpenLibraryDoc;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const [imgError, setImgError] = useState(false);
    const authorStr = book.author_name?.slice(0, 2).join(', ');
    const amazonUrl = getAmazonSearchUrl(book.title, book.author_name?.[0]);
    const hasCover = book.cover_i && !imgError;

    const metaParts: string[] = [];
    if (book.first_publish_year) metaParts.push(String(book.first_publish_year));
    if (book.edition_count) metaParts.push(`${book.edition_count} ed.`);

    return (
        <Card>
            <CoverWrapper>
                {hasCover ? (
                    <CoverImage
                        src={getCoverUrl(book.cover_i!)}
                        alt={`Cover of ${book.title}`}
                        loading="lazy"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <NoCover aria-hidden>📖</NoCover>
                )}
            </CoverWrapper>
            <Info>
                <Title title={book.title}>{book.title}</Title>
                {authorStr && <Author>by {authorStr}</Author>}
                {metaParts.length > 0 && <Meta>{metaParts.join(' · ')}</Meta>}
            </Info>
            <AmazonLink href={amazonUrl} target="_blank" rel="noopener noreferrer"> Find on Amazon</AmazonLink>
        </Card>
    );
};
