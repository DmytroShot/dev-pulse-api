import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import axios from 'axios';

const prisma = new PrismaClient();

export const analyzeRepo = async (req: Request, res: Response) => {
    const { owner, repo } = req.query;

    try {
        const response = await axios.get(`https://api.github.com/repos/${owner}/${repo}`);
        const { stargazers_count, forks_count, open_issues_count, description } = response.data;

        const savedData = await prisma.repository.upsert({
            where: { fullName: `${owner}/${repo}` },
            update: {
                stars: stargazers_count,
                forks: forks_count,
                issues: open_issues_count,
                lastChecked: new Date(),
            },
            create: {
                fullName: `${owner}/${repo}`,
                description: description,
                stars: stargazers_count,
                forks: forks_count,
                issues: open_issues_count,
            },
        });

        res.json({
            message: "Дані збережено в Postgres!",
            data: savedData
        });
    } catch (error) {
        res.status(500).json({ error: "Не вдалося отримати дані" });
    }
};