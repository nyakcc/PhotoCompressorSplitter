export class JobQueue {

    constructor() {

        this.jobs = [];

        this.running = false;

        this.cancelled = false;

    }

    add(job) {

        this.jobs.push(job);

    }

    addMany(jobs) {

        this.jobs.push(...jobs);

    }

    clear() {

        this.jobs = [];

    }

    size() {

        return this.jobs.length;

    }

    cancel() {

        this.cancelled = true;

    }

    reset() {

        this.cancelled = false;

    }

    async start(worker) {

        if (this.running) return;

        this.running = true;

        this.cancelled = false;

        while (this.jobs.length > 0) {

            if (this.cancelled) break;

            const job = this.jobs.shift();

            await worker(job);

        }

        this.running = false;

    }

}