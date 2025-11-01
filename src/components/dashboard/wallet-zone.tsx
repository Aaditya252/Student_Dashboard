import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { type Transaction } from "@/lib/types";
import { ArrowDown, ArrowUp, Download } from "lucide-react";
import { Separator } from "../ui/separator";

const transactions: Transaction[] = [
  { id: "1", type: "recharge", amount: 50, description: "Wallet Recharge" },
  { id: "2", type: "debit", amount: 3, description: "Lunch Meal" },
  { id: "3", type: "debit", amount: 2, description: "Breakfast" },
];

export function WalletZone() {
  const balance = 28;

  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>My Wallet</CardTitle>
        <CardDescription>Manage your meal credits and view transactions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-gradient-to-tr from-primary to-primary-lighter p-6 text-primary-foreground shadow-lg">
          <p className="text-sm">Remaining Credits</p>
          <p className="font-headline text-4xl font-bold">{balance}</p>
        </div>
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            Recharge Wallet
        </Button>
        <Separator />
        <div>
          <h4 className="mb-2 font-medium">Recent Transactions</h4>
          <ul className="space-y-3">
            {transactions.map((tx) => (
              <li key={tx.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${tx.type === 'recharge' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                    {tx.type === 'recharge' ? <ArrowDown className="size-4"/> : <ArrowUp className="size-4"/>}
                  </div>
                  <span>{tx.description}</span>
                </div>
                <span className={`font-semibold ${tx.type === 'recharge' ? 'text-success' : 'text-foreground'}`}>
                  {tx.type === 'recharge' ? '+' : '-'}{tx.amount} credits
                </span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
