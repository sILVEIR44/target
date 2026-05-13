import { useSQLiteContext } from "expo-sqlite";

export function useTargetDatabase() {
  const db = useSQLiteContext();

  async function create(name: string, amount: number) {
    await db.runAsync(
      `
      INSERT INTO targets (name, amount)
      VALUES ($name, $amount)
      `,
      {
        $name: name,
        $amount: amount,
      },
    );
  }

  async function getAll() {
    const response = await db.getAllAsync(
      `
    SELECT t.id, t.name, t.amount AS goal,

    COALESCE(SUM(tr.amount), 0) AS accumulated

    FROM targets t

    LEFT JOIN transactions tr
    ON tr.target_id = t.id

    GROUP BY t.id

    ORDER BY CASE
    WHEN t.amount > 0
    THEN accumulated / t.amount
    ELSE 0
    END DESC,

    t.updated_at DESC
    `,
    );

    return response;
  }

  async function show(id: number) {
    const response = await db.getFirstAsync(
      `
    SELECT
      t.*,
      COALESCE(SUM(tr.amount), 0) AS accumulated

    FROM targets t

    LEFT JOIN transactions tr
      ON tr.target_id = t.id

    WHERE t.id = $id

    GROUP BY t.id
    `,
      {
        $id: id,
      },
    );

    return response;
  }

  async function update(id: number, name: string, amount: number) {
    await db.runAsync(
      `
    UPDATE targets
    SET
      name = $name,
      amount = $amount,
      updated_at = CURRENT_TIMESTAMP

    WHERE id = $id
    `,
      {
        $id: id,
        $name: name,
        $amount: amount,
      },
    );
  }

  async function remove(id: number) {

  await db.runAsync(
    `
    DELETE FROM targets
    WHERE id = $id
    `,
    {
      $id: id
    }
  );
}

  return {
    create,
    getAll,
    show,
    update,
    remove
  };
}
