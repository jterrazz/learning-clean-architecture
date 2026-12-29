*Hey there – I’m Jean-Baptiste, just another developer doing weird things with code. All my projects live on [jterrazz.com](https://jterrazz.com) – complete with backstories and lessons learned. Feel free to poke around – you might just find something useful!*

ℹ️ **This project is no longer maintained. It is kept here for archival purposes only.**

# Learning Clean Architecture

Architecture notes, spikes, and patterns in TS.

## Local database

The Compose example uses PostgreSQL 19 and a fresh, disposable database.
The image now stores its data under a versioned directory in
`/var/lib/postgresql`. If you need records from an earlier PostgreSQL 15
container, back them up before recreating the service and restore them
into a new database. The example runs schema migrations only.
