import { View } from "react-native";
import { router } from "expo-router";
import { Button } from "@/components/Button";
import { PageHeader } from "@/components/PageHeader";
import CurrencyInput from "react-native-currency-input";
import Input from "@/components/Input";
import { useState } from "react";
import { colors } from "@/theme";
import { styles } from "@/components/Input/styles";
import { useTargetDatabase } from "@/database/useTargetDatabase";

export default function Target() {
  const [name, setName] = useState("");
  const [value, setValue] = useState<number | null>(0);

  const { create } = useTargetDatabase();

  async function handleSave() {
    if (!name.trim()) {
      return alert("Informe o nome da meta");
    }

    if (!value || value <= 0) {
      return alert("Informe um valor válido");
    }

    await create(name, value);

    router.back();
  }

  const handleDelete = () => {
    router.back();
  };
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <PageHeader
        title="Meta"
        subtitle="Crie e gerencie suas metas financeiras"
        rightButton={{
          icon: "delete",
          onPress: handleDelete,
        }}
      />

      <View style={{ marginTop: 32, gap: 24 }}>
        <Input
          label="Nome da meta"
          placeholder="Exemplo: Viagem para a praia"
        />

        <View style={{ gap: 8 }}>
          <CurrencyInput
            style={styles.input}
            placeholder="0,00"
            placeholderTextColor={colors.gray[400]}
            value={value}
            onChangeValue={setValue}
            delimiter="."
            separator=","
            precision={2}
            minValue={0}
          />
        </View>
        <Button title="Salvar" onPress={handleSave} />
      </View>
    </View>
  );
}
